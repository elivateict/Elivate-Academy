import { useRef } from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { motion, useInView } from "framer-motion";

const quickLinks = [
  { label: "About Us", to: "/about" },
  { label: "Curriculum", to: "/curriculum" },
  { label: "Alumni", to: "/alumni" },
  { label: "Contact", to: "/contact" },
];

const services = [
  "Full-Stack Development",
  "Mobile App Development",
  "Internet of Things (IoT)",
  "Basic Computer Skills",
  "Digital Marketing",
];

function Footer() {
  const year = new Date().getFullYear();
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.1 });

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#080d1e] via-[#060a18] to-[#030612] text-gray-200"
    >
      {/* Top accent line - brighter */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent" />

      {/* Background glow - more visible */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-40 bg-indigo-500/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative max-w-7xl mx-auto px-6 md:px-16 lg:px-24 pt-14 pb-8"
      >

        {/* ================= TOP ================= */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12">

          {/* ===== BRAND ===== */}
          <div className="md:col-span-2 space-y-5">
            <Link to="/" className="inline-flex items-center gap-4 group">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-white/10 flex items-center justify-center overflow-hidden ring-2 ring-indigo-500/20 group-hover:ring-indigo-400/40 transition-all">
                
              </div>
              <span className="text-2xl font-bold text-white tracking-wide group-hover:text-indigo-200 transition-colors">
                Elivate Academy
              </span>
            </Link>

            <p className="text-sm md:text-base text-gray-300 max-w-md leading-relaxed">
              Elivate Academy empowers the next generation of developers through
              hands-on, project-based bootcamps designed for real-world success.
            </p>

            {/* Decorative stats */}
            <div className="flex gap-6 pt-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">4+</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">Courses</span>
              </div>
              <div className="w-px h-6 bg-white/20" />
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">100+</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">Alumni</span>
              </div>
            </div>
          </div>

          {/* ===== QUICK LINKS ===== */}
          <div>
            <h3 className="text-xs font-semibold text-indigo-200 tracking-[0.2em] uppercase mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="group flex items-center gap-2 text-gray-300 hover:text-indigo-200 transition-colors"
                  >
                    <span className="h-1 w-1 rounded-full bg-indigo-500/50 group-hover:bg-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ===== SERVICES & SOCIAL ===== */}
          <div className="space-y-8">

            {/* OUR SERVICES */}
            <div>
              <h3 className="text-xs font-semibold text-indigo-200 tracking-[0.2em] uppercase mb-5">
                Our Services
              </h3>
              <ul className="space-y-2">
                {services.map((service) => (
                  <li key={service}>
                    <Link
                      to="/curriculum"
                      className="group flex items-center gap-2.5 py-1.5 px-3 -mx-3 rounded-lg text-sm text-gray-300
                        hover:text-white hover:bg-white/5
                        border-l-2 border-transparent hover:border-indigo-400/60
                        transition-all duration-200"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/50 group-hover:bg-indigo-400 shrink-0 transition-colors" />
                      <span>{service}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONNECT WITH US */}
            <div>
              <h3 className="text-xs font-semibold text-indigo-200 tracking-[0.2em] uppercase mb-4">
                Connect With Us
              </h3>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="group h-12 w-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center
                    hover:bg-pink-500/20 hover:border-pink-400/50 hover:scale-110
                    hover:shadow-[0_0_30px_rgba(236,72,153,0.4)]
                    transition-all duration-300"
                >
                  <FaInstagram className="text-lg text-gray-300 group-hover:text-pink-300 transition-colors" />
                </a>
                <a
                  href="#"
                  className="group h-12 w-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center
                    hover:bg-blue-500/20 hover:border-blue-400/50 hover:scale-110
                    hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]
                    transition-all duration-300"
                >
                  <FaFacebookF className="text-lg text-gray-300 group-hover:text-blue-300 transition-colors" />
                </a>
                <a
                  href="252614068829"
                  className="group h-12 w-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center
                    hover:bg-green-500/20 hover:border-green-400/50 hover:scale-110
                    hover:shadow-[0_0_30px_rgba(34,197,94,0.4)]
                    transition-all duration-300"
                >
                  <FaWhatsapp className="text-lg text-gray-300 group-hover:text-green-300 transition-colors" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* ================= BOTTOM ================= */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
            
              <span className="text-sm text-gray-400">
                © {year} Elivate Academy. All rights reserved.
              </span>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-gray-400 hover:text-indigo-200 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-indigo-200 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

      </motion.div>
    </footer>
  );
}

export default Footer;
