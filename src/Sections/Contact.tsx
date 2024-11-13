import React from "react";
import { 
  FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope, FaPhone, 
  FaUser, FaBirthdayCake, FaMapMarkerAlt 
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="py-10 bg-gray-100 text-gray-800">
      <h2 className="text-3xl font-bold text-center mb-8">Contact Information</h2>
      <div className="container max-w-2xl mx-auto flex flex-col items-center space-y-6 bg-white p-8 rounded-lg shadow-md">
        
        {/* Full Name */}
        <div className="flex items-center space-x-3">
          <FaUser className="text-2xl text-blue-500" />
          <p className="text-lg">Full Name: Asmaa Sharaf Youssef</p>
        </div>

        {/* Date of Birth */}
        <div className="flex items-center space-x-3">
          <FaBirthdayCake className="text-2xl text-pink-500" />
          <p className="text-lg">DOB: March 6, 2002</p>
        </div>

        {/* Address */}
        <div className="flex items-center space-x-3">
          <FaMapMarkerAlt className="text-2xl text-green-500" />
          <p className="text-lg">Address: Cairo, Egypt</p>
        </div>

        {/* Email */}
        <div className="flex items-center space-x-3">
          <FaEnvelope className="text-2xl text-red-500" />
          <p className="text-lg">Asmaa.Sharaf084@gmail.com</p>
        </div>
        
        {/* Phone */}
        <div className="flex items-center space-x-3">
          <FaPhone className="text-2xl text-yellow-500" />
          <p className="text-lg">+20 106 530 7167</p>
        </div>

        {/* Social Media Links */}
        <div className="flex space-x-6 mt-4">
          <a href="https://github.com/Asmaa63" target="_blank" rel="noopener noreferrer">
            <FaGithub className="text-3xl hover:text-gray-500 transition duration-300" />
          </a>
          <a href="https://www.linkedin.com/in/asmaa-sharaf-a94203242/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="text-3xl hover:text-gray-500 transition duration-300" />
          </a>
          <a href="https://wa.me/201065307167" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp className="text-3xl hover:text-gray-500 transition duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
