import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.section
      id="about"
      className="py-16 bg-gray-50"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-5xl mx-auto bg-white p-10 rounded-2xl shadow-lg">
        <h2 className="text-4xl font-bold text-center text-indigo-700 mb-8">
          About Me
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          I'm <span className="font-semibold text-indigo-600">Asmaa Sharaf Youssef</span>, a passionate{" "}
          <span className="font-semibold text-indigo-600">
            Frontend Developer
          </span>{" "}
          specializing in building modern, responsive web applications using{" "}
          <span className="font-semibold text-indigo-600">
            Next.js, React, TypeScript, and Tailwind CSS
          </span>. I enjoy crafting clean, scalable code and user-friendly
          interfaces that deliver seamless user experiences.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Over the past two years, I’ve worked on multiple projects including{" "}
          <span className="font-medium">e-commerce platforms, admin dashboards,</span>{" "}
          and <span className="font-medium">mobile apps</span> using React Native.
          My focus is on performance, reusability, and staying up to date with
          the latest frontend technologies.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed">
          I’m currently seeking a{" "}
          <span className="font-semibold text-indigo-600">
            frontend development role
          </span>{" "}
          where I can contribute to impactful projects, collaborate with
          talented teams, and continue growing as a developer.
        </p>
      </div>
    </motion.section>
  );
};

export default About;
