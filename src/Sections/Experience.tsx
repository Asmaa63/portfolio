import React from "react";
import { motion } from "framer-motion";

const experienceData = [
  {
    role: "React Native Developer",
    company: "Proxym Group",
    duration: "August 2024 - October 2024",
    desc: "Proxym Group is a leading global technology company that provides innovative digital solutions to help businesses accelerate their digital transformation. Founded in 2006, the company operates across various fields including software development, artificial intelligence, the Internet of Things (IoT), and mobile applications. With international branches in countries like Tunisia and Egypt, Proxym Group serves global clients across diverse sectors such as finance, telecommunications, and more. With a team of experts and extensive industry experience, the company is committed to delivering comprehensive technological solutions that meet client needs and enable them to adapt to rapid technological advancements.",
    description: "Worked on mobile app development using React Native."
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
            <h3 className="text-xl font-semibold">{exp.role} - {exp.duration}</h3>
            <p className="text-gray-600">{exp.company}</p>
            <p className="text-gray-600">{exp.desc}</p>
            <p>{exp.description}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Experience;
