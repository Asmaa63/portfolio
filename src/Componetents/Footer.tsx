import React from "react";
import { Link } from "react-router-dom";
import * as IconsFa from "react-icons/fa";

const FaGithub = IconsFa.FaGithub as any;
const FaLinkedin = IconsFa.FaLinkedin as any;
const FaWhatsapp = IconsFa.FaWhatsapp as any;
const FaHeart = IconsFa.FaHeart as any;
const FaArrowUp = IconsFa.FaArrowUp as any;

const quickLinks = [
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/certificates", label: "Certificates" },
  { to: "/contact", label: "Contact" },
];

const socials = [
  { href: "https://github.com/Asmaa63", icon: FaGithub, label: "GitHub" },
  { href: "https://www.linkedin.com/in/asmaa-sharaf-a94203242/", icon: FaLinkedin, label: "LinkedIn" },
  { href: "https://wa.me/201065307167", icon: FaWhatsapp, label: "WhatsApp" },
];

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative bg-[#07070c] border-t border-white/8 overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] opacity-[0.07] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(99,102,241,1) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Logo + About */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-base shadow-lg shadow-indigo-500/30"
                style={{ background: "linear-gradient(135deg, #6366f1, #a855f7)" }}
              >
                A
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                Asmaa<span className="text-indigo-400">.</span>
              </span>
            </div>

            <p className="text-gray-500 text-base leading-relaxed max-w-xs">
              Frontend Developer crafting modern, responsive web experiences with Next.js & React.
            </p>

            <div className="flex items-center gap-2 mt-5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-sm font-medium">
                Available for work
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-5 tracking-wider uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-gray-500 hover:text-indigo-400 text-base transition-colors duration-200 flex items-center gap-3 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/40 group-hover:bg-indigo-400 transition-colors duration-200" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Social */}
          <div>
            <h4 className="text-white font-bold text-base mb-5 tracking-wider uppercase">
              Connect
            </h4>

            <p className="text-gray-500 text-base mb-2">
              Feel free to reach out:
            </p>

            <a
              href="mailto:Asmaa.Sharaf084@gmail.com"
              className="text-indigo-400 hover:text-indigo-300 text-base transition-colors duration-200 font-medium block mb-6"
            >
              Asmaa.Sharaf084@gmail.com
            </a>

            <div className="flex gap-3">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-gray-400 border border-white/10 bg-white/5 hover:text-white hover:border-indigo-500/50 hover:bg-indigo-500/15 hover:shadow-md hover:shadow-indigo-500/20 transition-all duration-300"
                >
                  <Icon className="text-base" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/8 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © 2025 Asmaa Sharaf Youssef. All rights reserved.
          </p>

          <p className="text-gray-600 text-sm flex items-center gap-1.5">
            Built with{" "}
            <FaHeart className="text-rose-500 text-xs" /> using React & Tailwind
            CSS
          </p>

          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 border border-white/10 bg-white/5 hover:text-white hover:border-indigo-500/50 hover:bg-indigo-500/15 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <FaArrowUp className="text-xs" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;