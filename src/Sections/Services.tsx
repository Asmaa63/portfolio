import React from "react";
import { motion } from "framer-motion";

const servicesData = [
  {
    title: "Frontend Development (React / Next.js)",
    description:
      "Building modern, responsive, and high-performance web applications using React and Next.js, with clean, scalable code and component-based architecture.",
  },
  {
    title: "Responsive Web Design",
    description:
      "Creating pixel-perfect layouts optimized for all screen sizes and devices using Tailwind CSS, ensuring a seamless user experience everywhere.",
  },
  {
    title: "API Integration & Data Handling",
    description:
      "Connecting applications with REST APIs to display real-time data, handle authentication, and manage CRUD operations efficiently.",
  },
  {
    title: "Performance Optimization",
    description:
      "Improving website performance through code optimization, lazy loading, and efficient state management for faster load times.",
  },
  {
    title: "State Management (Redux / Context API)",
    description:
      "Implementing effective state management strategies for large-scale apps using Redux Toolkit or Context API for smooth and predictable UI updates.",
  },
  {
    title: "Version Control & Collaboration",
    description:
      "Utilizing Git and GitHub for source control, ensuring efficient collaboration, and maintaining clean development workflows.",
  },
];

const Services = () => {
  return (
    <motion.section
      id="services"
      className="py-16 bg-white"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold text-center text-indigo-700 mb-10">
        Offered Services
      </h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((service, index) => (
          <motion.div
            key={index}
            className="bg-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
          >
            <h3 className="text-2xl font-semibold text-indigo-600 mb-3">
              {service.title}
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Services;
