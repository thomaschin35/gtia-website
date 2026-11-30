import {
  createBrowserRouter,
  Navigate,
  Outlet,
  ScrollRestoration,
  useMatches,
} from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Events = lazy(() => import("./pages/Events"));
const Resources = lazy(() => import("./pages/Resources"));
const CareerResources = lazy(() => import("./pages/CareerResources"));
const NotFound = lazy(() => import("./pages/NotFound"));

const withSuspense = (Component) => (
  <Suspense fallback={null}>
    <Component />
  </Suspense>
);

// The tab title for the home page; the same as in index.html.
const SITE_TITLE = "GTIA - Georgia Tech International Ambassadors";

// Root layout: resets scroll to the top on page changes (and restores it on
// back/forward) so a new page doesn't open where the last one was scrolled.
// It also names the browser tab from the route's `handle.title`.
const RootLayout = () => {
  const title = useMatches().at(-1)?.handle?.title;

  useEffect(() => {
    document.title = title ? `${title} | GTIA` : SITE_TITLE;
  }, [title]);

  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
};

const routes = [
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: withSuspense(Home),
      },
      {
        path: "/v2",
        element: <Navigate to="/" replace />,
      },
      {
        path: "/about",
        handle: { title: "About" },
        element: withSuspense(About),
      },
      {
        path: "/events",
        handle: { title: "Events" },
        element: withSuspense(Events),
      },
      {
        path: "/resources",
        handle: { title: "Resources" },
        element: withSuspense(Resources),
      },
      {
        path: "/resources/career",
        handle: { title: "Career resources" },
        element: withSuspense(CareerResources),
      },
      {
        path: "/join",
        element: <Navigate to="/resources#join" replace />,
      },
      {
        path: "*",
        handle: { title: "Page not found" },
        element: withSuspense(NotFound),
      },
    ],
  },
];

// Routes and links are written from "/"; the router adds the folder the site is
// served from (see `base` in vite.config.js).
const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL,
});

export default router;
