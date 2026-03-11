import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe, User } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/InlineLogo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "Packages", path: "/packages" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isHome = location.pathname === "/";

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "glass-panel py-2 shadow-md"
          : isHome
            ? "py-4 bg-transparent"
            : "glass-panel py-3"
      }`}
    >
      <div className="flex items-center justify-between mx-auto max-w-7xl px-6 lg:px-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="LegaLink"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                location.pathname === link.path
                  ? "text-[#E8315B] bg-[#E8315B]/10"
                  : scrolled || !isHome
                    ? "text-slate-600 hover:text-[#E8315B] hover:bg-[#E8315B]/5"
                    : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-all ${
              scrolled || !isHome
                ? "text-slate-500 hover:text-slate-700"
                : "text-white/80 hover:text-white"
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>EN</span>
          </button>
          <button className="btn-brand px-5 py-2.5 rounded-full text-sm flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>OFW Portal</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 rounded-xl transition-colors ${
            scrolled || !isHome ? "text-slate-800" : "text-white"
          }`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-panel mt-3 mx-4 p-5 rounded-2xl overflow-hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-semibold p-3 rounded-xl transition-all ${
                    location.pathname === link.path
                      ? "bg-[#E8315B]/10 text-[#E8315B]"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <hr className="border-slate-100 my-4" />
            <button className="w-full btn-brand py-3 rounded-xl text-sm flex items-center justify-center gap-2">
              <User className="w-4 h-4" />
              <span>OFW Portal</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
