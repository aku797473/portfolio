import React from "react";
import { FaGithub, FaInstagram, FaLinkedin, FaEnvelope, FaCode } from "react-icons/fa";

export default function Footer() {
  const socialLinks = [
    {
      icon: <FaGithub size={28} />,
      link: "https://github.com/aku797473/nrmalweb.git",
      color: "hover:text-gray-300"
    },
    {
      icon: <FaInstagram size={28} />,
      link: "https://www.instagram.com/x_ak666_y?igsh=emE2Z3EyOHVyZzNr",
      color: "hover:text-pink-500"
    },
    {
      icon: <FaLinkedin size={28} />,
      link: "https://www.linkedin.com/in/amit-kumar-mishra-575b3332b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      color: "hover:text-blue-600"
    },
    {
      icon: <FaEnvelope size={28} />,
      link: "mailto:akagnihotri797473@gmail.com",
      color: "hover:text-red-500"
    },
    {
      icon: <FaCode size={28} />,
      link: "https://leetcode.com/",
      color: "hover:text-yellow-500"
    }
  ];

  const sections = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" }
  ];

  return (
    <footer className="w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0">

        {/* Left: Name & copyright */}
        <div className="text-center md:text-left">
          <p className="text-2xl font-bold mb-1">Amit Kumar Mishra</p>
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Thanks for visiting.
          </p>
        </div>

        {/* Middle: Section links */}
        <div className="flex gap-6 flex-wrap justify-center">
          {sections.map((section, idx) => (
            <a
              key={idx}
              href={section.link}
              className="text-gray-300 hover:text-white transition text-lg"
            >
              {section.name}
            </a>
          ))}
        </div>

        {/* Right: Social Icons */}
        <div className="flex gap-6 justify-center">
          {socialLinks.map((social, idx) => (
            <a
              key={idx}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`transition transform hover:scale-125 ${social.color}`}
            >
              <div className="p-3 bg-gray-700 rounded-full shadow-lg hover:shadow-2xl transition-colors duration-300">
                {social.icon}
              </div>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
