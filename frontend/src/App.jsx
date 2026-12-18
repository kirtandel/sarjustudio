import "./App.css";
import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "./components/Preloader";
import ParticleField from "./components/ParticleField";
import StudioNav from "./components/StudioNav";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import { SmoothScroll, ScrollProgress, EASE } from "./components/motion";
import Home from "./pages/Home";
import About from "./pages/About";
import Work from "./pages/Work";
import WorkDetail from "./pages/WorkDetail";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import { Toaster } from "./components/ui/sonner";

function RouteScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: "auto" });

    // Recompute GSAP ScrollTrigger positions after route mounts
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(id);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:category" element={<WorkDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function Shell() {
  return (
    <>
      <RouteScrollReset />
      <Preloader />
      <ScrollProgress />
      <StudioNav />
      <AnimatedRoutes />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

function App() {
  return (
    <SmoothScroll>
      <div className="App grain">
        <ParticleField />
        <div className="relative z-10">
          <BrowserRouter>
            <Shell />
          </BrowserRouter>
          <Toaster richColors position="bottom-center" />
        </div>
      </div>
    </SmoothScroll>
  );
}

export default App;
