import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    // Fetch a page's code when a link is hovered or touched, so it opens instantly on click.
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
  });

  return router;
};
