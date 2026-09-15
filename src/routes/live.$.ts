import { createFileRoute } from "@tanstack/react-router";
// Plain static HTML pages (public/live/**), inlined at build time so they are
// served reliably from the edge runtime on pretty URLs like /live/hall-1.
import hall1 from "../../public/live/hall-1/index.html?raw";
import hall2 from "../../public/live/hall-2/index.html?raw";
import hall3 from "../../public/live/hall-3/index.html?raw";
import admin from "../../public/live/online-admin/index.html?raw";
import live from "../../public/live/index.html?raw";

const PAGES: Record<string, string> = {
  "": live,
  "hall-1": hall1,
  "hall-2": hall2,
  "hall-3": hall3,
  "online-admin": admin,
};

export const Route = createFileRoute("/live/$")({
  server: {
    handlers: {
      GET: ({ params }) => {
        const key = String((params as { _splat?: string })._splat ?? "").replace(/^\/+|\/+$/g, "");
        const html = PAGES[key];
        if (!html) return new Response("Not found", { status: 404 });
        return new Response(html, {
          headers: { "content-type": "text/html; charset=utf-8" },
        });
      },
    },
  },
});
