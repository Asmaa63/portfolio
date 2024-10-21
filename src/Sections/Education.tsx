import React from "react";
import { motion } from "framer-motion";

const educationData = [
  {
    degree: "Bachelor's in Computer Science",
    content: "Graduated from the Faculty of Computer Science and AI at Sadat City University with a Very Good rating, GPA: 3.2.",
    year: "2021-2024",
  },
];

const Education = () => {
  return (
    <motion.section 
      className="py-10" 
      initial={{ opacity: 0, y: 50 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-3xl font-bold text-center mb-8">My Education</h2>
      <div className="container mx-auto">
        {educationData.map((edu, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-lg mb-4">
            <h3 className="text-xl font-semibold">{edu.degree}</h3>
            <p className="text-gray-600">{edu.content}</p>
            <p className="text-gray-600">{edu.year}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Education;
