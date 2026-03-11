import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Youtube,
  MapPin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import logo from "../assets/LegaLink-Logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A2E] text-slate-400 relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8315B]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#F5C518]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="inline-block">
              <img
                src={logo}
                alt="LegaLink"
                className="h-12 brightness-0 invert"
              />
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#F5C518]">
              Linking you to the World
            </p>
            <p className="text-sm leading-relaxed text-slate-500 max-w-xs">
              The ultimate gateway for OFWs to explore Vietnam and the
              Philippines, with flexible BNPL payments, curated tours, and
              trusted Halal hotels, Halal restaurants, and Halal kitchen
              partners.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <div
                  key={i}
                  className="bg-white/5 p-2.5 rounded-xl hover:bg-[#E8315B] hover:text-white transition-all duration-300 cursor-pointer border border-white/5"
                >
                  <Icon className="w-4 h-4" />
                </div>
              ))}
            </div>
          </div>

          {/* Destinations */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">
              Destinations
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                "Ha Long Bay",
                "Boracay",
                "Ninh Binh",
                "Palawan",
                "Da Nang",
              ].map((d) => (
                <li key={d}>
                  <Link
                    to="/destinations"
                    className="hover:text-[#E8315B] transition-colors duration-200"
                  >
                    {d}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#F5C518] transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/packages"
                  className="hover:text-[#F5C518] transition-colors duration-200"
                >
                  Packages
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="hover:text-[#F5C518] transition-colors duration-200"
                >
                  OFW Promos
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="hover:text-[#F5C518] transition-colors duration-200"
                >
                  Terms
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="hover:text-[#F5C518] transition-colors duration-200"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div className="lg:col-span-4">
            <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">
              Stay Connected
            </h4>
            <ul className="space-y-4 text-sm mb-8">
              <li className="flex items-start gap-3">
                <MapPin className="text-[#E8315B] w-4 h-4 shrink-0 mt-0.5" />
                <span>Near Al Mutlaq Hotel, King Abdulaziz Rd, KSA</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-[#E8315B] w-4 h-4 shrink-0" />
                <span>+966 50 360 2359</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-[#E8315B] w-4 h-4 shrink-0" />
                <span>info@legacyglobalsa.com</span>
              </li>
            </ul>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#E8315B]/50 transition-all"
              />
              <button className="btn-brand p-2.5 rounded-xl">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-slate-600">
          <p>
            &copy; {new Date().getFullYear()} LegaLink Marketing Services. All
            rights reserved.
          </p>
          <div className="flex items-center gap-1 mt-3 md:mt-0">
            <span>Powered by:</span>
            <span className="text-[#F5C518] font-bold">
              {" "}
              Legacy Global Commercial Services Co.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
