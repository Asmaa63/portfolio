import React from 'react';

type ButtonProps = {
  text: string;
  onClick?: () => void;
  href?: string;
  className?: string;
};

const Button: React.FC<ButtonProps> = ({ text, onClick, href, className }) => {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition ${className}`}
      >
        {text}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;
