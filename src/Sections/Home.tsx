import { motion } from "framer-motion";
import * as IconsFa from "react-icons/fa";

const FaGithub = IconsFa.FaGithub as any;
const FaLinkedin = IconsFa.FaLinkedin as any;
const FaWhatsapp = IconsFa.FaWhatsapp as any;
const FaDownload = IconsFa.FaDownload as any;

const Home = () => {
  return (
    <section className="relative flex flex-col justify-center items-center min-h-screen overflow-hidden bg-[#0a0a0f] px-8 py-24">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 20% 40%, rgba(99,102,241,0.2) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 70%, rgba(168,85,247,0.16) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
        <motion.div
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(99,102,241,0.28) 0%, transparent 70%)",
            top: "8%",
            left: "3%",
            filter: "blur(50px)",
          }}
          animate={{ x: [0, 35, 0], y: [0, -25, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(168,85,247,0.22) 0%, transparent 70%)",
            bottom: "3%",
            right: "3%",
            filter: "blur(60px)",
          }}
          animate={{ x: [0, -30, 0], y: [0, 25, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute w-64 h-64 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)",
            top: "50%",
            left: "50%",
            filter: "blur(40px)",
          }}
          animate={{ x: [0, 20, -20, 0], y: [0, -15, 15, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-16 md:gap-28 max-w-6xl w-full">
        <motion.div
          className="relative flex-shrink-0"
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
        >
          <motion.div
            className="absolute inset-[-10px] rounded-full"
            style={{
              background: "conic-gradient(from 0deg, #6366f1, #a855f7, #ec4899, #6366f1)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          />
          <div
            className="absolute inset-[-20px] rounded-full opacity-40"
            style={{
              background: "radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 70%)",
              filter: "blur(20px)",
            }}
          />
          <div className="relative w-64 h-64 md:w-[340px] md:h-[340px] rounded-full p-[4px] bg-[#0a0a0f]">
            <img
              src={require("../assets/Me/profile.jpg")}
              alt="Asmaa Sharaf"
              className="w-full h-full rounded-full object-cover"
            />
          </div>

          <motion.div
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2.5 bg-[#13131f] border border-white/15 rounded-full px-5 py-2 shadow-2xl shadow-black/50 whitespace-nowrap"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-sm shadow-emerald-400/50" />
            <span className="text-sm text-gray-200 font-semibold">Available for work</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="text-center md:text-left"
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
        >
          <motion.p
            className="text-indigo-400 text-sm font-bold tracking-[0.35em] uppercase mb-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Frontend Developer
          </motion.p>

          <h1 className="text-5xl md:text-7xl font-black text-white leading-none tracking-tight">
            Asmaa{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)",
              }}
            >
              Sharaf
            </span>
          </h1>

          <p className="mt-6 text-gray-300 text-xl md:text-2xl font-light max-w-lg leading-relaxed">
            Crafting high-performance web experiences with{" "}
            <span className="text-indigo-400 font-semibold">Next.js</span> &{" "}
            <span className="text-purple-400 font-semibold">React</span>
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-2.5 mt-7">
            {["Next.js", "React", "TypeScript", "Tailwind CSS"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 text-sm font-semibold text-indigo-300 bg-indigo-500/10 border border-indigo-500/25 rounded-full hover:bg-indigo-500/20 hover:border-indigo-500/50 transition-all duration-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center md:items-start gap-6 mt-11">
            <motion.a
              href={require("./CV/Asmaa_Sharaf_NextJS_Developer_CV.pdf")}
              download
              className="relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl font-bold text-white text-base overflow-hidden group"
              style={{
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                boxShadow: "0 0 35px rgba(99,102,241,0.4), 0 4px 20px rgba(0,0,0,0.3)",
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaDownload className="text-sm relative z-10" />
              <span className="relative z-10">Download CV</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            </motion.a>

            <div className="flex items-center gap-3">
              {[
                { href: "https://github.com/Asmaa63", icon: FaGithub, label: "GitHub" },
                { href: "https://www.linkedin.com/in/asmaa-sharaf-a94203242/", icon: FaLinkedin, label: "LinkedIn" },
                { href: "https://wa.me/201065307167", icon: FaWhatsapp, label: "WhatsApp" },
              ].map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-400 border border-white/10 bg-white/5 hover:text-white hover:border-indigo-500/60 hover:bg-indigo-500/15 hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  title={label}
                >
                  <Icon className="text-lg" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="text-xs tracking-[0.25em] uppercase font-medium">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-gray-500 to-transparent"
          animate={{ scaleY: [1, 0.4, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
};

export default Home;