import React from "react";
import { motion } from "framer-motion";
import * as IconsFa from "react-icons/fa";

const FaGraduationCap = IconsFa.FaGraduationCap as any;
const FaStar = IconsFa.FaStar as any;

const educationData = [
  {
    degree: "Bachelor of Computer Science",
    university: "University of Sadat City",
    gpa: "GPA: 3.2",
    year: "Oct 2021 – Jul 2024",
    description:
      "Graduated from the Faculty of Computer Science and Artificial Intelligence, majoring in Information Systems. Graduation project: Plantify – a React-based promotional website for plant disease detection.",
    highlights: ["Information Systems", "AI Faculty", "Graduation Project: Plantify"],
  },
];

const Education = () => {
  return (
    <section id="education" className="relative py-28 bg-[#0a0a0f] overflow-hidden">
      <div
        className="absolute bottom-0 right-0 w-[550px] h-[550px] opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,1) 0%, transparent 65%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute top-1/3 left-0 w-[350px] h-[350px] opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,1) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-8">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-indigo-400 text-sm font-bold tracking-[0.35em] uppercase mb-3">
            Academic Background
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white">
            Edu
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #a855f7)" }}
            >
              cation
            </span>
          </h2>
          <div className="mt-5 w-20 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>

        <div className="relative pl-8 border-l-2 border-white/10">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              className="relative mb-8"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2, duration: 0.65 }}
            >
              <div className="absolute -left-[41px] top-8 w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 border-[3px] border-[#0a0a0f] shadow-xl shadow-indigo-500/40 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-9 hover:border-indigo-500/30 hover:bg-white/[0.07] transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/20"
                      style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.2))" }}
                    >
                      <FaGraduationCap className="text-indigo-400 text-lg" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white leading-tight">{edu.degree}</h3>
                      <p className="text-indigo-400 font-semibold text-base mt-1">{edu.university}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="px-4 py-1.5 text-sm font-semibold text-purple-300 bg-purple-500/10 border border-purple-500/25 rounded-full">
                      {edu.year}
                    </span>
                    <span className="px-4 py-1.5 text-sm font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-full flex items-center gap-1.5">
                      <FaStar className="text-xs text-emerald-400" />
                      {edu.gpa}
                    </span>
                  </div>
                </div>

                <p className="text-gray-400 leading-relaxed text-base mb-6">{edu.description}</p>

                <div className="flex flex-wrap gap-2">
                  {edu.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-3 py-1.5 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-xl hover:border-indigo-500/30 transition-colors duration-200"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;