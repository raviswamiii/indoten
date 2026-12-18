import { createFileRoute } from "@tanstack/react-router";
import { robotsTxt } from "@/lib/seo";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: ({ request }) =>
        new Response(robotsTxt(request), {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        }),
    },
  },
});
