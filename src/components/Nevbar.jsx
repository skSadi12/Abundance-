import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false); // mobile menu
  const [scrolled, setScrolled] = useState(false); // scroll opacity

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 
      ${scrolled ? "bg-white/70 backdrop-blur-md shadow" : "bg-white"}`}
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* 3 equal sections */}
        <div className="grid grid-cols-3 items-center h-16 relative">
          {/* Left: Logo */}
          <div className="flex items-center justify-start">
            <span className="text-xl font-bold text-green-700">Abundance</span>
          </div>

          {/* Center: Menu (Desktop) */}
          <div className="hidden md:flex items-center justify-center gap-8">
            <a href="#portfolio" className="text-gray-700 hover:text-green-700">Portfolio</a>
            <a href="#platform" className="text-gray-700 hover:text-green-700">Platform</a>
            <a href="#contact" className="text-gray-700 hover:text-green-700">Contact</a>
          </div>

          {/* Right: Mobile Toggle */}
          <div className="flex justify-end">
            <button
              className="md:hidden text-gray-700 text-2xl"
              onClick={() => setOpen(!open)}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>

          {/* Absolute Right Button (Desktop) */}
          <div className="hidden md:block absolute right-0">
            <button className="bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800">
              Get Started
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white/90 backdrop-blur-md border-t">
          <div className="flex flex-col px-4 py-4 gap-4">
            <a href="#portfolio" className="text-gray-700 hover:text-green-700">Portfolio</a>
            <a href="#platform" className="text-gray-700 hover:text-green-700">Platform</a>
            <a href="#contact" className="text-gray-700 hover:text-green-700">Contact</a>
            <button className="bg-green-700 text-white py-2 rounded-lg hover:bg-green-800">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
