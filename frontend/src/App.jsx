import "./App.css";
import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import SplashCursor from "./components/SplashCursor";
import Home from "./pages/Home";
import About from "./pages/About";
import Work from "./pages/Work";
import WorkDetail from "./pages/WorkDetail";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import { Toaster } from "./components/ui/sonner";

function ScrollToTopOnRoute() {
  const { pathname } = window.location;
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function App() {
  // Add custom cursor
  useEffect(() => {
    // Add custom cursor styles
    const style = document.createElement('style');
    style.textContent = `
      * {
        cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="8" fill="%23FF2D95" stroke="%23ffffff" stroke-width="2"/><circle cx="16" cy="16" r="2" fill="%23ffffff"/></svg>') 16 16, auto !important;
      }
      
      a, button, [role="button"], .btn, .card, input, textarea, select, .interactive {
        cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="10" fill="%23FF6B1A" stroke="%23ffffff" stroke-width="2"/><circle cx="16" cy="16" r="3" fill="%23ffffff"/></svg>') 16 16, pointer !important;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, []);

  // Check if current page is a work detail page
  const isWorkDetailPage = location.pathname.startsWith('/work/') && location.pathname !== '/work';
  
  // Disable inspection for entire website
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
      
      // Create custom message element
      const message = document.createElement('div');
      message.textContent = '🚫 This function is disabled';
      message.style.position = 'fixed';
      message.style.top = `${e.clientY - 40}px`;
      message.style.left = `${e.clientX}px`;
      message.style.transform = 'translateX(-50%)';
      message.style.background = '#ff2d2dff';
      message.style.color = 'white';
      message.style.padding = '8px 16px';
      message.style.borderRadius = '8px';
      message.style.fontSize = '14px';
      message.style.fontWeight = '600';
      message.style.zIndex = '10000';
      message.style.pointerEvents = 'none';
      message.style.boxShadow = '0 4px 12px rgba(255, 45, 149, 0.3)';
      message.style.opacity = '0';
      message.style.transition = 'all 0.3s ease';
      
      document.body.appendChild(message);
      
      // Fade in animation
      setTimeout(() => {
        message.style.opacity = '1';
        message.style.transform = 'translateX(-50%) translateY(0)';
      }, 10);
      
      // Fade out and remove
      setTimeout(() => {
        message.style.opacity = '0';
        message.style.transform = 'translateX(-50%) translateY(-10px)';
        setTimeout(() => {
          if (message.parentNode) {
            message.parentNode.removeChild(message);
          }
        }, 300);
      }, 1500);
    };
    
    const handleKeyDown = (e) => {
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I') || (e.ctrlKey && e.shiftKey && e.key === 'C') || (e.ctrlKey && e.key === 'u')) {
        e.preventDefault();
      }
    };
    const handleDevTools = (e) => {
      if (e.keyCode === 123) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keydown', handleDevTools);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keydown', handleDevTools);
    };
  }, []);

  return (
    <div className="App grain">
      <BrowserRouter>
        <ScrollToTopOnRoute />
        {!isWorkDetailPage && (
          <SplashCursor
            DENSITY_DISSIPATION={2}
            VELOCITY_DISSIPATION={5.5}
            PRESSURE={0.15}
            CURL={24}
            SPLAT_RADIUS={0.09}
            SPLAT_FORCE={5000}
            COLOR_UPDATE_SPEED={10}
            SHADING={false}
            RAINBOW_MODE={true}
            COLOR="#A855F7"
          />
        )}
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:category" element={<WorkDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
        <WhatsAppFloat />
      </BrowserRouter>
      <Toaster richColors position="bottom-center" />
    </div>
  );
}

export default App;
