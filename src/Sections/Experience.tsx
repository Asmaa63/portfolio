import React from "react";
import { motion } from "framer-motion";

const experienceData = [
  {
    role: "Frontend Developer (Freelance)",
    company: "CareBridge Therapeutics",
    duration: "Mar 2025 – Apr 2025",
    type: "Freelance",
    desc: "Developed authentication and user management modules integrated with REST APIs, enhancing login speed and reliability by 25%. Designed reusable components and optimized performance, improving load times by 30%. Deployed the project on Vercel ensuring smooth scalability.",
    details: [
      "Built authentication and user management modules integrated with REST APIs.",
      "Designed reusable components to improve code scalability and consistency.",
      "Optimized app performance, improving load speed by 30%.",
      "Deployed project on Vercel for production-ready scalability.",
    ],
  },
  {
    role: "React Native Developer (Internship)",
    company: "PROXYM GROUP",
    duration: "Aug 2024 – Oct 2024",
    type: "Internship",
    desc: "Contributed to mobile app development using React Native and REST APIs. Deployed projects on Microsoft Azure, reducing deployment time by 15% and improving API response handling by 20%.",
    details: [
      "Implemented CRUD operations and authentication using React Native with REST APIs.",
      "Deployed apps on Microsoft Azure, reducing deployment time by 15%.",
      "Enhanced API response handling, improving app load time by 20%.",
    ],
  },
  {
    role: "React Web Developer (Internship)",
    company: "Digital Egypt Pioneers Initiative (DEPI)",
    duration: "Jul 2024 – Nov 2024",
    type: "Internship",
    desc: "Worked on a Social Media Dashboard project focused on frontend development using React. Improved UI and optimized API calls, increasing data retrieval efficiency by 20%.",
    details: [
      "Developed responsive frontend interfaces using React.",
      "Optimized API calls for improved performance and data retrieval speed.",
      "Collaborated using Git and GitHub, reducing integration issues by 40%.",
    ],
  },
  {
    role: "Front-End Instructor",
    company: "Google Developer Student Clubs (GDSC)",
    duration: "Feb 2022 – Jul 2022",
    type: "Volunteer",
    desc: "Led workshops and training sessions teaching students practical web development skills, fostering collaboration and improving technical proficiency.",
    details: [
      "Conducted workshops on HTML, CSS, and React fundamentals.",
      "Encouraged collaboration and hands-on learning through group projects.",
      "Mentored students to improve code quality and best practices.",
    ],
  },
];

const typeBadgeColor: Record<string, string> = {
  Freelance: "text-emerald-300 bg-emerald-500/10 border-emerald-500/25",
  Internship: "text-indigo-300 bg-indigo-500/10 border-indigo-500/25",
  Volunteer:  "text-yellow-300 bg-yellow-500/10 border-yellow-500/25",
};

const Experience = () => {
  return (
    <section id="experience" className="relative py-28 bg-[#0a0a0f] overflow-hidden">
      <div
        className="absolute top-0 left-0 w-[550px] h-[550px] opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,1) 0%, transparent 65%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,1) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-8">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-indigo-400 text-sm font-bold tracking-[0.35em] uppercase mb-3">
            Work History
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white">
            Experi
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #a855f7)" }}
            >
              ence
            </span>
          </h2>
          <div className="mt-5 w-20 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>

        <div className="relative pl-8 border-l-2 border-white/10 space-y-8">
          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15, duration: 0.65 }}
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] top-8 w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 border-[3px] border-[#0a0a0f] shadow-xl shadow-indigo-500/40 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-9 hover:border-indigo-500/30 hover:bg-white/[0.07] transition-all duration-300 group">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <p className="text-indigo-400 font-semibold text-base mt-1">{exp.company}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className={`px-4 py-1.5 text-sm font-bold border rounded-full ${typeBadgeColor[exp.type]}`}>
                      {exp.type}
                    </span>
                    <span className="px-4 py-1.5 text-sm text-gray-400 bg-white/5 border border-white/10 rounded-full font-medium">
                      {exp.duration}
                    </span>
                  </div>
                </div>

                <p className="text-gray-400 text-base leading-relaxed mb-5">{exp.desc}</p>

                <ul className="space-y-3">
                  {exp.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-base text-gray-400">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;