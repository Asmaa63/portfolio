import React from "react";
import { motion } from "framer-motion";

const educationData = [
  {
    degree: "Bachelor of Computer Science",
    university: "University of Sadat City",
    gpa: "GPA: 3.2",
    year: "Oct 2021 – Jul 2024",
    description:
      "Graduated from the Faculty of Computer Science and Artificial Intelligence, majoring in Information Systems. Graduation project: Plantify – a React-based promotional website for plant disease detection.",
  },
];

const Education = () => {
  return (
    <motion.section
      id="education"
      className="py-16 bg-white"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold text-center text-indigo-700 mb-10">
        Education
      </h2>
      <div className="max-w-4xl mx-auto space-y-6">
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            className="bg-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-indigo-600 mb-2">
              {edu.degree}
            </h3>
            <p className="text-lg text-gray-800 font-medium">
              {edu.university}
            </p>
            <p className="text-gray-600 mb-2">{edu.year}</p>
            <p className="text-gray-700">{edu.description}</p>
            <p className="text-indigo-600 font-medium mt-2">{edu.gpa}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Education;
