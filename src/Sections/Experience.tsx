import React from "react";
import { motion } from "framer-motion";

const experienceData = [
  {
    role: "React Native Developer",
    company: "Proxym Group",
    duration: "August 2024 - October 2024",
    desc: "Proxym Group is a global technology leader offering digital solutions in software, AI, IoT, and mobile apps, with branches in Tunisia and Egypt. Worked on mobile app development using React Native, supporting clients in their digital transformation across diverse sectors.",
  },
];

const Experience = () => {
  return (
    <motion.section 
      className="py-10" 
      initial={{ opacity: 0, y: 50 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-3xl font-bold text-center mb-8">Experience</h2>
      <div className="container mx-auto">
        {experienceData.map((exp, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-lg mb-4">
            <h3 className="text-xl font-semibold">{exp.role}</h3>
            <h3 className="text-lg font-semibold">{exp.duration}</h3>
            <p className="text-gray-600">{exp.company}</p>
            <p className="text-gray-600">{exp.desc}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Experience;
