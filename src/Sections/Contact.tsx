import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
  FaUser,
  FaBirthdayCake,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <motion.section
      id="contact"
      className="py-16 bg-gray-50 text-gray-800"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold text-center text-indigo-700 mb-10">
        Contact Information
      </h2>

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center space-y-6">
        {/* Full Name */}
        <div className="flex items-center space-x-4">
          <FaUser className="text-2xl text-indigo-600" />
          <p className="text-lg font-medium">Asmaa Sharaf Yousef</p>
        </div>

        {/* Date of Birth
        <div className="flex items-center space-x-4">
          <FaBirthdayCake className="text-2xl text-pink-500" />
          <p className="text-lg font-medium">March 6, 2002</p>
        </div> */}

        {/* Address */}
        <div className="flex items-center space-x-4">
          <FaMapMarkerAlt className="text-2xl text-green-600" />
          <p className="text-lg font-medium">Cairo, Egypt</p>
        </div>

        {/* Email */}
        <div className="flex items-center space-x-4">
          <FaEnvelope className="text-2xl text-red-500" />
          <a
            href="mailto:Asmaa.Sharaf084@gmail.com"
            className="text-lg font-medium hover:text-indigo-600 transition duration-300"
          >
            Asmaa.Sharaf084@gmail.com
          </a>
        </div>

        {/* Phone */}
        <div className="flex items-center space-x-4">
          <FaPhone className="text-2xl text-yellow-500" />
          <a
            href="tel:+201065307167"
            className="text-lg font-medium hover:text-indigo-600 transition duration-300"
          >
            +20 106 530 7167
          </a>
        </div>

        {/* Social Media Links */}
        <div className="flex space-x-8 mt-6">
          <a
            href="https://github.com/Asmaa63"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="text-3xl text-gray-700 hover:text-indigo-600 transition duration-300" />
          </a>
          <a
            href="https://www.linkedin.com/in/asmaa-sharaf-a94203242/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="text-3xl text-gray-700 hover:text-indigo-600 transition duration-300" />
          </a>
          <a
            href="https://wa.me/201065307167"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp className="text-3xl text-gray-700 hover:text-green-500 transition duration-300" />
          </a>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
