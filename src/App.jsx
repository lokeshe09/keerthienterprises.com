import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppWidget from "./components/WhatsAppWidget";
import { useEffect } from "react";
import ScrollManager from "./components/ScrollManager";
import Preloader from "./components/Preloader";
import { initSmoothScroll } from "./lib/smoothScroll";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Locations from "./pages/Locations";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import Faq from "./pages/Faq";

// Each page fades in when you navigate to it.
function AnimatedRoutes() {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="page-enter">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  useEffect(() => initSmoothScroll(), []);
  return (
    <Router>
      <Preloader />
      <ScrollManager />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-grow">
          <AnimatedRoutes />
        </main>
        <Footer />
        <WhatsAppWidget />
      </div>
    </Router>
  );
}
