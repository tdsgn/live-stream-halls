import { createFileRoute } from "@tanstack/react-router";
// Plain static HTML page (public/live/index.html), inlined at build time so it
// is served reliably from the edge runtime.
import liveHtml from "../../public/live/index.html?raw";

export const Route = createFileRoute("/live/")({
  server: {
    handlers: {
      GET: () =>
        new Response(liveHtml, {
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
    },
  },
});
