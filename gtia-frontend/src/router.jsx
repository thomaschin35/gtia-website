import {
  createBrowserRouter,
  Navigate,
  Outlet,
  ScrollRestoration,
} from "react-router-dom";
import { lazy, Suspense } from "react";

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

// Root layout: resets scroll to the top on page changes (and restores it on
// back/forward) so a new page doesn't open where the last one was scrolled.
const RootLayout = () => (
  <>
    <ScrollRestoration />
    <Outlet />
  </>
);

const router = createBrowserRouter([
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
        element: withSuspense(About),
      },
      {
        path: "/events",
        element: withSuspense(Events),
      },
      {
        path: "/resources",
        element: withSuspense(Resources),
      },
      {
        path: "/resources/career",
        element: withSuspense(CareerResources),
      },
      {
        path: "/join",
        element: <Navigate to="/resources#join" replace />,
      },
      {
        path: "*",
        element: withSuspense(NotFound),
      },
    ],
  },
]);

export default router;
