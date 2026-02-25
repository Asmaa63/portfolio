import React from "react";
import { motion } from "framer-motion";

const servicesData = [
  {
    icon: "⚡",
    title: "Frontend Development (React / Next.js)",
    description:
      "Building modern, responsive, and high-performance web applications using React and Next.js, with clean, scalable code and component-based architecture.",
  },
  {
    icon: "📱",
    title: "Responsive Web Design",
    description:
      "Creating pixel-perfect layouts optimized for all screen sizes and devices using Tailwind CSS, ensuring a seamless user experience everywhere.",
  },
  {
    icon: "🔗",
    title: "API Integration & Data Handling",
    description:
      "Connecting applications with REST APIs to display real-time data, handle authentication, and manage CRUD operations efficiently.",
  },
  {
    icon: "🚀",
    title: "Performance Optimization",
    description:
      "Improving website performance through code optimization, lazy loading, and efficient state management for faster load times.",
  },
  {
    icon: "🗂",
    title: "State Management (Redux / Context API)",
    description:
      "Implementing effective state management strategies for large-scale apps using Redux Toolkit or Context API for smooth and predictable UI updates.",
  },
  {
    icon: "🔧",
    title: "Version Control & Collaboration",
    description:
      "Utilizing Git and GitHub for source control, ensuring efficient collaboration, and maintaining clean development workflows.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Services = () => {
  return (
    <section id="services" className="relative py-28 bg-[#0a0a0f] overflow-hidden">
      <div
        className="absolute bottom-0 left-0 w-[550px] h-[550px] opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,1) 0%, transparent 65%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,1) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-8">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-indigo-400 text-sm font-bold tracking-[0.35em] uppercase mb-3">
            What I offer
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white">
            My{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #a855f7)" }}
            >
              Services
            </span>
          </h2>
          <div className="mt-5 w-20 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-indigo-500/40 hover:-translate-y-2 transition-all duration-300"
              variants={cardVariants}
            >
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              <h3 className="text-white font-bold text-lg mb-3 group-hover:text-indigo-300 transition-colors duration-300 leading-snug">
                {service.title}
              </h3>
              <p className="text-gray-400 text-base leading-relaxed">{service.description}</p>

              <div className="mt-7 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500 rounded-full" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;