import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa"; // Import icons
import { useEffect, useState } from "react";

const Home = () => {
  const [text, setText] = useState("");
  const fullText = "Asmaa Sharf";

  // Typing effect animation with a blinking cursor
  useEffect(() => {
    let currentIndex = 0;
    const intervalId = setInterval(() => {
      setText(fullText.slice(0, currentIndex + 1));
      currentIndex++;
      if (currentIndex === fullText.length) clearInterval(intervalId);
    }, 100);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <section className="relative flex flex-col justify-center items-center h-screen bg-gradient-to-r from-indigo-600 to-purple-600 p-8">
      {/* Background overlay animation */}
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.3) 10%, transparent 60%)",
          backgroundSize: "200% 200%",
        }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="relative flex flex-col md:flex-row items-center space-y-12 md:space-y-0 md:space-x-16"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Profile Image */}
        <motion.img
          src={require("../assets/Me/profile.jpg")}
          alt="Profile"
          className="w-72 h-72 md:w-96 md:h-96 rounded-full shadow-2xl object-cover"
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />

        {/* Text Section */}
        <motion.div
          className="text-center md:text-left text-white"
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h1 className="text-4xl md:text-7xl font-extrabold">
            {text}
            <span className="animate-blink">|</span> {/* Blinking cursor */}
          </h1>
          <p className="mt-6 text-xl md:text-2xl font-light">
            Front-End Developer (ReactJs)
          </p>

          {/* Social Media Links */}
          <div className="flex justify-center md:justify-start space-x-6 mt-8">
            <a href="https://github.com/Asmaa63" target="_blank" rel="noopener noreferrer">
              <FaGithub className="text-3xl hover:text-gray-300 transition duration-300" />
            </a>
            <a href="https://www.linkedin.com/in/asmaa-sharaf-a94203242/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className="text-3xl hover:text-gray-300 transition duration-300" />
            </a>
            <a href="https://wa.me/201065307167" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp className="text-3xl hover:text-gray-300 transition duration-300" />
            </a>
          </div>

          {/* Download CV Button */}
          <motion.a
            href={require("./CV/Asmaa_Sharaf_React.pdf")}
            download
            className="mt-8 inline-block px-6 py-3 bg-gradient-to-r from-white to-indigo-400 text-indigo-600 font-semibold text-lg rounded-full shadow-md hover:from-indigo-100 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download CV
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Home;
