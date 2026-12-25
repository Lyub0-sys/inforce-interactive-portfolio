export default {
    async fetch(request, env, ctx) {
        const url = new URL(request.url);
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
        if (url.pathname === "/vehicles" && request.method === "GET") {
            const result = await env.DB
                .prepare("SELECT id, make, model FROM vehicles")
                .run();

            return Response.json(result.results, { headers });
        }

        return new Response("Not found", { status: 404, headers });
    }
};