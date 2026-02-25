import React from "react";
import { motion } from "framer-motion";

const skills = [
  { label: "Next.js", level: 90 },
  { label: "React", level: 92 },
  { label: "TypeScript", level: 82 },
  { label: "Tailwind CSS", level: 88 },
  { label: "React Native", level: 70 },
];

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "10+", label: "Projects Built" },
  { value: "5+", label: "Certificates" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

const About = () => {
  return (
    <motion.section
      id="about"
      className="relative py-28 bg-[#0a0a0f] overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div
        className="absolute top-0 right-0 w-[650px] h-[650px] opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,1) 0%, transparent 65%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,1) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-8">
        <motion.div className="mb-18" variants={itemVariants}>
          <p className="text-indigo-400 text-sm font-bold tracking-[0.35em] uppercase mb-3">
            Get to know me
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white">
            About{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #a855f7)" }}
            >
              Me
            </span>
          </h2>
          <div className="mt-5 w-20 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start mt-14">
          <motion.div className="space-y-7" variants={itemVariants}>
            <p className="text-gray-200 text-lg leading-relaxed">
              Hi! I'm{" "}
              <span className="text-white font-bold">Asmaa Sharaf Youssef</span>, a passionate{" "}
              <span className="text-indigo-400 font-bold">Frontend Developer</span>{" "}
              specializing in building modern, responsive web applications using{" "}
              <span className="text-purple-400 font-semibold">Next.js, React, TypeScript,</span>{" "}
              and <span className="text-purple-400 font-semibold">Tailwind CSS</span>.
            </p>
            <p className="text-gray-400 text-base leading-relaxed">
              Over the past two years, I've worked on multiple projects including e-commerce
              platforms, admin dashboards, and mobile apps using React Native. My focus is on
              performance, reusability, and staying up to date with the latest frontend technologies.
            </p>
            <p className="text-gray-400 text-base leading-relaxed">
              I'm currently seeking a{" "}
              <span className="text-indigo-400 font-semibold">frontend development role</span>{" "}
              where I can contribute to impactful projects, collaborate with talented teams, and
              continue growing as a developer.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4">
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all duration-300"
                >
                  <p className="text-3xl font-black text-white">{value}</p>
                  <p className="text-sm text-gray-500 mt-1.5 font-medium">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bg-white/5 border border-white/10 rounded-3xl p-9 hover:border-white/15 transition-colors duration-300"
            variants={itemVariants}
          >
            <h3 className="text-white font-bold text-xl mb-8 flex items-center gap-2">
              <span
                className="w-2 h-6 rounded-full inline-block"
                style={{ background: "linear-gradient(180deg, #6366f1, #a855f7)" }}
              />
              Core Skills
            </h3>
            <div className="space-y-6">
              {skills.map(({ label, level }, i) => (
                <div key={label}>
                  <div className="flex justify-between mb-2.5">
                    <span className="text-gray-200 text-base font-semibold">{label}</span>
                    <span className="text-indigo-400 text-sm font-bold font-mono">{level}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "linear-gradient(90deg, #6366f1, #a855f7)" }}
                      initial={{ width: 0 }}
                      animate={{ width: `${level}%` }}
                      transition={{ duration: 1.1, delay: 0.6 + i * 0.12, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;