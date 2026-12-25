import type { RouteObject } from "react-router-dom";
import Home from "@/pages/home/page";
import About from "@/pages/about/page";
import Programs from "@/pages/programs/page";
import IgboRoots from "@/pages/igbo-roots/page";
import GetSupport from "@/pages/get-support/page";
import Volunteer from "@/pages/volunteer/page";
import Partner from "@/pages/partner/page";
import Donate from "@/pages/donate/page";
import Gallery from "@/pages/gallery/page";
import Contact from "@/pages/contact/page";
import Privacy from "@/pages/privacy/page";
import Accessibility from "@/pages/accessibility/page";
import NotFound from "@/pages/NotFound";

const routes: RouteObject[] = [
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
  { path: "/programs", element: <Programs /> },
  { path: "/igbo-roots", element: <IgboRoots /> },
  { path: "/get-support", element: <GetSupport /> },
  { path: "/volunteer", element: <Volunteer /> },
  { path: "/partner", element: <Partner /> },
  { path: "/donate", element: <Donate /> },
  { path: "/gallery", element: <Gallery /> },
  { path: "/contact", element: <Contact /> },
  { path: "/privacy", element: <Privacy /> },
  { path: "/accessibility", element: <Accessibility /> },
  { path: "*", element: <NotFound /> },
];

export default routes;