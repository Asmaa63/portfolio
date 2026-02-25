import React from "react";
import * as IconsFa from "react-icons/fa";
import { motion } from "framer-motion";

const FaUser = IconsFa.FaUser as any;
const FaMapMarkerAlt = IconsFa.FaMapMarkerAlt as any;
const FaEnvelope = IconsFa.FaEnvelope as any;
const FaPhone = IconsFa.FaPhone as any;
const FaGithub = IconsFa.FaGithub as any;
const FaLinkedin = IconsFa.FaLinkedin as any;
const FaWhatsapp = IconsFa.FaWhatsapp as any;

const contactItems = [
  { icon: FaUser, color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/20", label: "Asmaa Sharaf Yousef", href: null },
  { icon: FaMapMarkerAlt, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20", label: "Cairo, Egypt", href: null },
  { icon: FaEnvelope, color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20", label: "Asmaa.Sharaf084@gmail.com", href: "mailto:Asmaa.Sharaf084@gmail.com" },
  { icon: FaPhone, color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20", label: "+20 106 530 7167", href: "tel:+201065307167" },
];

const socials = [
  { icon: FaGithub, href: "https://github.com/Asmaa63", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/asmaa-sharaf-a94203242/", label: "LinkedIn" },
  { icon: FaWhatsapp, href: "https://wa.me/201065307167", label: "WhatsApp" },
];

const Contact = () => {
  return (
    <section id="contact" className="relative py-28 bg-[#0a0a0f] overflow-hidden">
      <div
        className="absolute top-0 right-0 w-[550px] h-[550px] opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,1) 0%, transparent 65%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[350px] h-[350px] opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,1) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-3xl mx-auto px-8">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-indigo-400 text-sm font-bold tracking-[0.35em] uppercase mb-3">
            Get in touch
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white">
            Contact{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #a855f7)" }}
            >
              Me
            </span>
          </h2>
          <div className="mt-5 w-20 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>

        <motion.div
          className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

          <div className="p-10 space-y-6">
            {contactItems.map(({ icon: Icon, color, bg, label, href }, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-5 group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 ${bg}`}>
                  <Icon className={`text-lg ${color}`} />
                </div>
                {href ? (
                  <a
                    href={href}
                    className="text-gray-200 hover:text-indigo-400 transition-colors duration-300 text-base font-medium"
                  >
                    {label}
                  </a>
                ) : (
                  <p className="text-gray-200 text-base font-medium">{label}</p>
                )}
              </motion.div>
            ))}

            <div className="border-t border-white/10 pt-8 mt-8">
              <p className="text-gray-500 text-sm uppercase tracking-widest mb-5 font-semibold">Find me on</p>
              <div className="flex gap-4">
                {socials.map(({ icon: Icon, href, label }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={label}
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-gray-400 border border-white/10 bg-white/5 hover:text-white hover:border-indigo-500/50 hover:bg-indigo-500/15 hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300"
                    whileHover={{ scale: 1.12, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                  >
                    <Icon className="text-lg" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;