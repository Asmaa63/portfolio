import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 shadow-lg text-white py-4 mt-auto">
      <div className="container mx-auto text-center">
        <p>&copy; 2024 Asmaa Sharaf Youssef. All rights reserved.</p>
        <p>
          <a href="https://github.com/Asmaa63" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">GitHub</a> | 
          <a href="https://www.linkedin.com/in/asmaa-sharaf-a94203242/" target="_blank" rel="noopener noreferrer" className="ml-2 text-blue-400 hover:underline">LinkedIn</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
