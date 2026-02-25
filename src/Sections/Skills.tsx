import { motion } from "framer-motion";
import {
  SiNextdotjs, SiReact, SiTypescript, SiJavascript,
  SiTailwindcss, SiRedux, SiGit, SiFramer, SiJson
} from "react-icons/si";
import { FaCode, FaMobile, FaLayerGroup, FaGitAlt } from "react-icons/fa";

const skillsData = [
  { name: "Next.js", level: "Expert", icon: SiNextdotjs, color: "#ffffff" },
  { name: "React", level: "Expert", icon: SiReact, color: "#61DAFB" },
  { name: "TypeScript", level: "Advanced", icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", level: "Expert", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Tailwind CSS", level: "Expert", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Redux Toolkit", level: "Advanced", icon: SiRedux, color: "#764ABC" },
  { name: "Context API", level: "Advanced", icon: FaLayerGroup, color: "#a78bfa" },
  { name: "REST API", level: "Advanced", icon: FaCode, color: "#34d399" },
  { name: "Responsive Design", level: "Expert", icon: FaMobile, color: "#f472b6" },
  { name: "Framer Motion", level: "Intermediate", icon: SiFramer, color: "#ffffff" },
  { name: "Git & GitHub", level: "Advanced", icon: SiGit, color: "#F05032" },
  { name: "React Hooks", level: "Expert", icon: SiReact, color: "#61DAFB" },
  { name: "JSON", level: "Advanced", icon: SiJson, color: "#gray" },
  { name: "Scalability", level: "Advanced", icon: FaGitAlt, color: "#a855f7" },
];

const levelConfig: Record<string, { label: string; class: string; dot: string }> = {
  Expert:       { label: "Expert",       class: "text-emerald-300 bg-emerald-500/10 border-emerald-500/25", dot: "bg-emerald-400" },
  Advanced:     { label: "Advanced",     class: "text-indigo-300 bg-indigo-500/10 border-indigo-500/25",   dot: "bg-indigo-400" },
  Intermediate: { label: "Intermediate", class: "text-yellow-300 bg-yellow-500/10 border-yellow-500/25",   dot: "bg-yellow-400" },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

const Skills = () => {
  return (
    <section id="skills" className="relative py-28 bg-[#0a0a0f] overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] opacity-[0.09] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,1) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-8">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-indigo-400 text-sm font-bold tracking-[0.35em] uppercase mb-3">
            Tech Stack
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white">
            My{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #a855f7)" }}
            >
              Skills
            </span>
          </h2>
          <div className="mt-5 w-20 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto" />

          <div className="flex justify-center gap-6 mt-9">
            {Object.entries(levelConfig).map(([key, val]) => (
              <div key={key} className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${val.dot}`} />
                <span className="text-gray-400 text-sm font-medium">{val.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {skillsData.map((skill, index) => {
            const IconComponent = skill.icon as any;
            const config = levelConfig[skill.level];
            return (
              <motion.div
                key={index}
                className="group relative flex flex-col items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-6 hover:border-indigo-500/40 hover:-translate-y-2 transition-all duration-300 cursor-default overflow-hidden"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${skill.color}18 0%, transparent 70%)`,
                  }}
                />

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110"
                  style={{ color: skill.color }}
                >
                  <IconComponent />
                </div>

                <span className="text-white font-semibold text-sm text-center leading-tight group-hover:text-indigo-200 transition-colors duration-300">
                  {skill.name}
                </span>

                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border flex items-center gap-1.5 ${config.class}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                  {config.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;