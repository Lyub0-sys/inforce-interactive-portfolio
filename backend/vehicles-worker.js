export default {
    async fetch(request, env, ctx) {
        const url = new URL(request.url);

        if (url.pathname === "/vehicles" && request.method === "GET") {
            const result = await env.DB
                .prepare("SELECT id, make, model FROM vehicles")
                .run();

            return Response.json(result.results);
        }

        return new Response("Not found", { status: 404 });
    }
};