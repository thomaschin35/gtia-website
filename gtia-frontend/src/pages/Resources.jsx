import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollBehavior } from "../lib/motion";
import { Nav, Footer } from "../components/home";
import {
  ResourcesHero,
  Career,
  Community,
  Mentorship,
  Join,
  Help,
} from "../components/resources";

const Resources = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const scroll = () => {
      document.getElementById(id)?.scrollIntoView({
        behavior: scrollBehavior(),
        block: "start",
      });
    };
    const frame = requestAnimationFrame(scroll);
    const timeout = window.setTimeout(scroll, 100);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [hash]);

  return (
    <div className="resources min-h-screen bg-white font-sans text-ink">
      <Nav />
      <ResourcesHero />
      <Career />
      <Community />
      <Mentorship />
      <Help />
      <Join />
      <Footer />
    </div>
  );
};

export default Resources;
