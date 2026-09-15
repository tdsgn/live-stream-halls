import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Прямой эфир — Форум ТИШИНА 2.0 · Время перемен · 17 сентября 2026" },
      {
        name: "description",
        content:
          "Прямой эфир онлайн-форума ТИШИНА 2.0 «Время перемен»: три зала, 40+ экспертов рынка недвижимости.",
      },
      {
        property: "og:title",
        content: "Прямой эфир — Форум ТИШИНА 2.0 · Время перемен",
      },
      {
        property: "og:description",
        content: "Три зала прямого эфира онлайн-форума ТИШИНА 2.0 про недвижимость, инвестиции и капитал.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ href: "/live/" });
  },
  component: () => null,
});
