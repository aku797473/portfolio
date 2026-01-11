import React from "react";
import { FaGithub, FaInstagram, FaLinkedin, FaEnvelope, FaCode } from "react-icons/fa";

export default function Contact() {
  const contacts = [
    {
      name: "GitHub",
      icon: <FaGithub size={40} />,
      link: "https://github.com/aku797473/nrmalweb.git",
      color: "hover:text-gray-800"
    },
    {
      name: "Instagram",
      icon: <FaInstagram size={40} />,
      link: "https://www.instagram.com/x_ak666_y?igsh=emE2Z3EyOHVyZzNr",
      color: "hover:text-pink-500"
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin size={40} />,
      link: "https://www.linkedin.com/in/amit-kumar-mishra-575b3332b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      color: "hover:text-blue-600"
    },
    {
      name: "Email",
      icon: <FaEnvelope size={40} />,
      link: "mailto:akagnihotri797473@gmail.com",
      color: "hover:text-red-500"
    },
    {
      name: "LeetCode",
      icon: <FaCode size={40} />,
      link: "https://leetcode.com/",
      color: "hover:text-yellow-500"
    }
  ];

  return (
    <div
      id="contact"
      className="w-full bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 py-20"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
          Get in Touch
        </h1>
        <p className="text-gray-300 mb-14 text-lg md:text-xl">
          I’m always open to connect! Reach out via any of these platforms below.
        </p>

        <div className="flex justify-center gap-12 flex-wrap">
          {contacts.map((contact, index) => (
            <a
              key={index}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col items-center text-gray-200 transition transform hover:scale-125 ${contact.color}`}
            >
              <div className="p-6 bg-gray-700 rounded-full shadow-lg hover:shadow-2xl transition duration-300 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500">
                {contact.icon}
              </div>
              <span className="mt-3 text-lg md:text-xl font-medium">{contact.name}</span>
              <p className="mt-1 text-gray-400 text-sm md:text-base">Click to connect</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
