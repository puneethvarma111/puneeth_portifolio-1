import React, { Suspense, useEffect } from "react";
import Loader from "./components/Loader";
import { useHashRoute } from "./blog/useHashRoute";
const Navbar = React.lazy(() => import("./sections/Navbar"));
const Hero = React.lazy(() => import("./sections/Hero"));
const About = React.lazy(() => import("./sections/About"));
const Projects = React.lazy(() => import("./sections/Projects"));
const Experiences = React.lazy(() => import("./sections/Experiences"));
// const Testimonial = React.lazy(() => import("./sections/Testimonial"));
const Contact = React.lazy(() => import("./sections/Contact"));
const Footer = React.lazy(() => import("./sections/Footer"));
const Blog = React.lazy(() => import("./sections/Blog"));
// const Loader = React.lazy(() => import("./components/Loader"));

const App = () => {
  const route = useHashRoute();
  const onBlog = route.view === "blog" || route.view === "post";

  return (
    <Suspense fallback={<Loader />}>
      <div className="container mx-auto max-w-7xl">
        <Navbar blogActive={onBlog} />
        {onBlog ? <Blog route={route} /> : <Site section={route.section} />}
        <Footer />
      </div>
    </Suspense>
  );
};

function Site({ section }) {
  useEffect(() => {
    if (!section) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [section]);

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experiences />
      {/* <Testimonial /> */}
      <Contact />
    </>
  );
}

export default App;
