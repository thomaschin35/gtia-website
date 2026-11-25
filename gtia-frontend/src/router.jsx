import { createBrowserRouter, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Events = lazy(() => import("./pages/Events"));
const Resources = lazy(() => import("./pages/Resources"));
const CareerResources = lazy(() => import("./pages/CareerResources"));

const withSuspense = (Component) => (
  <Suspense fallback={null}>
    <Component />
  </Suspense>
);

const router = createBrowserRouter([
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
]);

export default router;
