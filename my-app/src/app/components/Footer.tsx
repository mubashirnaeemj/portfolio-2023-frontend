import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa"; // Import social media icons

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left side: Copyright */}
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Mubashir Naeem. All rights reserved.
        </p>

        {/* Right side: Social Media Links */}
        <div className="space-x-4">
          <a
            href="https://github.com/mubashirnaeemj" // Replace with your actual GitHub link
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-white transition-colors duration-300"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/mubashir-naeem-251595280/" // Replace with your actual LinkedIn link
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-white transition-colors duration-300"
          >
            <FaLinkedin size={24} />
          </a>
          <a
            href="YOUR_TWITTER_LINK" // Replace with your actual Twitter link
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-white transition-colors duration-300"
          >
            <FaTwitter size={24} />
          </a>
          <a
            href="mailto:mubashirnaeemj@gmail.com" // Replace with your actual email address
            className="text-gray-300 hover:text-white transition-colors duration-300"
          >
            <FaEnvelope size={24} />
          </a>
          {/* You can add more social media links here */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;