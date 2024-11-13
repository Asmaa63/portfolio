import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.section 
      id="about" 
      className="py-10 bg-gray-50" 
      initial={{ opacity: 0, y: 50 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-6">About Me</h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          Hello! I'm Asmaa Sharaf Youssef, a passionate <span className="font-semibold text-indigo-600">React Web Developer</span> with over two years of experience in creating modern, responsive applications. I’m dedicated to writing clean code and crafting user-friendly designs that make an impact.
        </p>
        <p className="text-lg text-gray-700 mt-4 leading-relaxed">
          Known for my attention to detail and eagerness to learn, I’m always exploring new technologies and working on personal projects to stay ahead. Whether collaborating or working independently, I bring a balance of creativity and technical expertise, aiming to build experiences that stand out.
        </p>
      </div>
    </motion.section>
  );
};

export default About;
