import React from "react";
import { motion } from "framer-motion";

const experienceData = [
  {
    role: "Frontend Developer (Freelance)",
    company: "CareBridge Therapeutics",
    duration: "Mar 2025 – Apr 2025",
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
    desc: "Worked on a Social Media Dashboard project focused on frontend development using React. Improved UI and optimized API calls, increasing data retrieval efficiency by 20%.",
    details: [
      "Developed responsive frontend interfaces using React.",
      "Optimized API calls for improved performance and data retrieval speed.",
      "Collaborated using Git and GitHub, reducing integration issues by 40%.",
    ],
  },
  {
    role: "Front-End Instructor",
    company: "Google Developer Student Clubs (GDSC) - University of Sadat City",
    duration: "Feb 2022 – Jul 2022",
    desc: "Led workshops and training sessions teaching students practical web development skills, fostering collaboration and improving technical proficiency.",
    details: [
      "Conducted workshops on HTML, CSS, and React fundamentals.",
      "Encouraged collaboration and hands-on learning through group projects.",
      "Mentored students to improve code quality and best practices.",
    ],
  },
];

const Experience = () => {
  return (
    <motion.section
      id="experience"
      className="py-16 bg-gray-50"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold text-center text-indigo-700 mb-10">
        Experience
      </h2>
      <div className="max-w-5xl mx-auto space-y-8">
        {experienceData.map((exp, index) => (
          <motion.div
            key={index}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform transition-all hover:scale-[1.02]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-indigo-700">
              {exp.role}
            </h3>
            <p className="text-lg font-medium text-gray-800">{exp.company}</p>
            <p className="text-sm text-gray-500 mb-4">{exp.duration}</p>
            <p className="text-gray-700 mb-4">{exp.desc}</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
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
