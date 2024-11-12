import React from "react";
import { motion } from "framer-motion";

const experienceData = [
  {
    role: "React Native Developer",
    company: "Proxym Group",
    duration: "August 2024 - October 2024",
    desc: "Proxym Group is a global technology leader offering digital solutions in software, AI, IoT, and mobile apps, with branches in Tunisia and Egypt. Worked on mobile app development using React Native, supporting clients in their digital transformation across diverse sectors.",
    details: [
      "Developed CRUD operations using React Native integrated with APIs.",
      "Implemented authentication systems via API for secure access.",
      "Deployed projects on Azure, enhancing skills in cloud deployment and management."
    ]
  },
  {
    role: "React Web Developer",
    company: "DEPI (Digital Egypt pioneers initiative) - Internship",
    duration: "July 2024 - November 2024",
    desc: "Worked on a 'Social Media Dashboard' project as part of the DEPI internship program.",
    details: [
      "Developed frontend interfaces using React.",
      "Utilized Git and GitHub for version control, collaborating effectively on team projects.",
      "Implemented API integrations and authentication, enhancing data handling and security skills."
    ]
  }
];

const Experience = () => {
  return (
    <motion.section 
      className="py-10 bg-gray-50" 
      initial={{ opacity: 0, y: 50 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-3xl font-bold text-center mb-8">Experience</h2>
      <div className="container mx-auto">
        {experienceData.map((exp, index) => (
          <motion.div
            key={index} 
            className="bg-white p-8 rounded-lg shadow-lg mb-8 transform transition-all hover:scale-105"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-indigo-700">{exp.role}</h3>
            <p className="text-lg font-medium text-gray-700">{exp.company}</p>
            <p className="text-md text-gray-500 mb-4">{exp.duration}</p>
            <p className="text-gray-800">{exp.desc}</p>
            <ul className="list-disc list-inside mt-4 space-y-2 text-gray-700">
              {exp.details.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Experience;
