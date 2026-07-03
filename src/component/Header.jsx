import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import CocLogo from "../assets/coc-logo.svg";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
    { name: "Our Members", path: "/more" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* Top Announcement Bar */}
      <div className="hidden md:flex bg-neutral-900 text-neutral-300 text-[11px] md:text-xs py-2 px-4 md:px-8 flex-col sm:flex-row justify-between items-center gap-2 border-b border-neutral-800">
        <div className="flex items-center gap-2 font-medium">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
          <p>Service Days: Tue (6:30 AM Online) | Thur (6:00 PM) | Sun (9:00 AM)</p>
        </div>
        <div className="flex items-center gap-4">
          <a href="mailto:rsucampuschurchofchrist@gmail.com" className="hover:text-amber-500 transition-colors">
            rsucampuschurchofchrist@gmail.com
          </a>
          <span className="text-neutral-700 hidden sm:inline">|</span>
          <a href="tel:+2347068617101" className="hover:text-amber-500 transition-colors">
            +234 706 861 7101
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-neutral-200/50 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 md:h-20">
            {/* Logo Section with 'COC' Emblem */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center gap-2.5 md:gap-3 group">
                <img
                  src={CocLogo}
                  alt="Church of Christ RSU Logo"
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full shadow-md object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="flex flex-col">
                  <span className="font-serif text-sm md:text-base font-extrabold tracking-tight text-neutral-900 leading-none group-hover:text-amber-600 transition-colors duration-300">
                    CAMPUS CHURCH
                  </span>
                  <span className="font-serif text-[10px] md:text-xs font-bold tracking-tight text-neutral-900 leading-none mt-0.5 group-hover:text-amber-600 transition-colors duration-300">
                    OF CHRIST
                  </span>
                  <span className="text-[8px] font-bold tracking-[0.15em] text-amber-600 uppercase mt-0.5 leading-none">
                    RSU, Port Harcourt
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative py-2 text-sm font-semibold tracking-wide transition-colors duration-300 ${
                    isActive(link.path)
                      ? "text-amber-600 font-bold"
                      : "text-neutral-600 hover:text-amber-600"
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-600 rounded-full"></span>
                  )}
                </Link>
              ))}
            </div>

            {/* Right Action (Desktop) - Clean & Simplified */}
            <div className="hidden md:flex items-center">
              <Link
                to="/contact"
                className="bg-amber-600 hover:bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full transition-all duration-300 hover:shadow-md hover:scale-105"
              >
                Join Us / Contact
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-lg text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 focus:outline-none transition-colors duration-200"
                aria-controls="mobile-menu"
                aria-expanded={isOpen}
              >
                <span className="sr-only">Open main menu</span>
                {!isOpen ? (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        {isOpen && (
          <div className="md:hidden bg-white/95 border-t border-neutral-200/50 shadow-inner" id="mobile-menu">
            <div className="px-2 pt-3 pb-4 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2.5 rounded-md text-base font-semibold ${
                    isActive(link.path)
                      ? "bg-amber-50 text-amber-700 font-bold"
                      : "text-neutral-700 hover:bg-neutral-50 hover:text-amber-600"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="border-t border-neutral-100 pt-4 pb-2 px-3 flex flex-col gap-3">
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center bg-amber-600 hover:bg-neutral-900 text-white text-sm font-bold uppercase tracking-wider py-3 rounded-xl transition-all duration-300"
                >
                  Join Us / Contact
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;