import React from "react";
import { FaUser, FaBirthdayCake, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { motion } from "framer-motion"; 

const About = () => {
  return (
    <motion.section 
      id="about" 
      className="py-10" 
      initial={{ opacity: 0, y: 50 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">About Me</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold mb-4">Who I Am</h3>
            <p className="text-gray-700">
              I am a React Web Developer with 2+ years of experience in crafting responsive, modern applications. Passionate about clean code and user-centric design, making every project impactful. Eager learner,
              constantly exploring new tech and personal projects to stay ahead in the field.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold mb-4">Personal Information</h3>
            <ul className="space-y-4">
              <li className="flex items-center">
                <FaUser className="text-blue-500 mr-3" />
                <span className="text-gray-700">Full Name: Asmaa Sharaf Youssef</span>
              </li>
              <li className="flex items-center">
                <FaBirthdayCake className="text-pink-500 mr-3" />
                <span className="text-gray-700">DOB: March 6, 2002</span>
              </li>
              <li className="flex items-center">
                <FaMapMarkerAlt className="text-green-500 mr-3" />
                <span className="text-gray-700">Address: Cairo, Egypt</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-red-500 mr-3" />
                <span className="text-gray-700">Email: AsmaaSharaf084@gmail.com</span>
              </li>
              <li className="flex items-center">
                <FaPhoneAlt className="text-yellow-500 mr-3" />
                <span className="text-gray-700">Phone: +20 1065307167</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
