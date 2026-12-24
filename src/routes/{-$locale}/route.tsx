import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";

import { NotFound } from "@/components/layout/NotFound";

/** Every page exists twice: at its French address and, with the same path, under /en. */
export const Route = createFileRoute("/{-$locale}")({
  beforeLoad: ({ params }) => {
    if (params.locale !== undefined && params.locale !== "en") throw notFound();
  },
  component: Outlet,
  notFoundComponent: NotFound,
});
