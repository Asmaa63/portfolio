import React from "react";
import { motion } from "framer-motion";

const servicesData = [
  {
    title: "Frontend Development with React",
    description: "Building responsive and interactive user interfaces using React, ensuring seamless and engaging user experiences.",
  },
  {
    title: "Interactive Web Applications",
    description: "Creating dynamic web applications that respond to user needs with high performance and responsiveness using React.",
  },
  {
    title: "Responsive Web Design",
    description: "Developing responsive web pages compatible with various devices, ensuring a comfortable experience for all users.",
  },
  {
    title: "API Integration",
    description: "Working with APIs to fetch and display data in real-time, enabling easy and dynamic data updates within the app.",
  },
  {
    title: "Performance Optimization",
    description: "Improving web app performance by minimizing file sizes and enhancing component responsiveness.",
  },
  {
    title: "State Management with Redux or Context API",
    description: "Managing data easily in large applications to enhance performance and maintain clean, scalable code.",
  },
];

const Services = () => {
  return (
    <motion.section 
      className="py-10" 
      initial={{ opacity: 0, y: 50 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-3xl font-bold text-center mb-8">Offered Services</h2>
      <div className="container mx-auto">
        {servicesData.map((service, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-lg mb-4">
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Services;
