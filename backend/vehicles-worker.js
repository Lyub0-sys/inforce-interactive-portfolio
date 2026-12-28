export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        const vehicleMatch = url.pathname.match(/^\/vehicles\/([1-9]\d*)$/);
        // CORS
        const origin = request.headers.get("Origin");

        const allowedOrigins = [
            "http://localhost:8000",
            "https://lyub0-sys.github.io"
        ];

        const headers = {
            "Vary": "Origin"
        };

        if (origin !== null && !allowedOrigins.includes(origin)) {
            return new Response("Forbidden", { status: 403, headers });
        }

        if (origin !== null) {
            headers["Access-Control-Allow-Origin"] = origin;
        }
        if ((url.pathname === "/vehicles" || vehicleMatch !== null) && request.method === "OPTIONS") {
            headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS";
            headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization";
            return new Response(null, { status: 204, headers });
        }
        if (url.pathname === "/vehicles" && request.method === "GET") {
            const result = await env.DB
                .prepare("SELECT id, make, model FROM vehicles")
                .run();

            return Response.json(result.results, { headers });
        }
        if ((url.pathname === "/vehicles" && request.method === "POST") || (vehicleMatch !== null && request.method === "PUT") ||
            (vehicleMatch !== null && request.method === "DELETE")) {
            const authorization = request.headers.get("Authorization");

            if (!env.VEHICLES_TEST_TOKEN ||
                authorization !== `Bearer ${env.VEHICLES_TEST_TOKEN}`) {
                headers["WWW-Authenticate"] = "Bearer";
                return new Response("Unauthorized", { status: 401, headers });
            }
            if (vehicleMatch !== null && request.method === "DELETE") {
                const vehicleId = Number(vehicleMatch[1]);
                if (!Number.isSafeInteger(vehicleId)) {
                    return new Response("Invalid vehicle id", { status: 400, headers });
                }
                const deleteResult = await env.DB
                    .prepare("DELETE FROM vehicles WHERE id = ?")
                    .bind(vehicleId)
                    .run();
                if (deleteResult.meta.changes === 0) {
                    return new Response("Vehicle not found", { status: 404, headers });
                }
                return Response.json({ message: "Vehicle deleted successfully" }, { status: 200, headers });
            }
            let body;
            try {
                body = await request.json();
            } catch (error) {
                return new Response("Invalid JSON", { status: 400, headers });
            }
            if (!body || !body.make || !body.model) {
                return new Response("Missing make or model", { status: 400, headers });
            }
            if (typeof body.make !== "string" || typeof body.model !== "string") {
                return new Response("Make and model must be strings", { status: 400, headers });
            }
            const make = body.make.trim();
            const model = body.model.trim();
            if (make === "" || model === "") {
                return new Response("Make and model cannot be empty", { status: 400, headers });
            }
            if (request.method === "PUT") {
                const id = Number(vehicleMatch[1]);

                if (!Number.isSafeInteger(id)) {
                    return new Response("Invalid vehicle id", { status: 400, headers });
                }
                const result = await env.DB
                    .prepare("UPDATE vehicles SET make = ?, model = ? WHERE id = ?")
                    .bind(make, model, id)
                    .run();

                if (result.meta.changes === 0) {
                    return new Response("Vehicle not found", { status: 404, headers });
                }

                return Response.json({ id: id, make: make, model: model }, { status: 200, headers });
            }
            const result = await env.DB
                .prepare("INSERT INTO vehicles (make, model) VALUES (?, ?)")
                .bind(make, model)
                .run();
            const vehicle = {
                id: result.meta.last_row_id,
                make: make,
                model: model
            };
            return Response.json(vehicle, { status: 201, headers });
        }
        return new Response("Not found", { status: 404, headers });
    }
};