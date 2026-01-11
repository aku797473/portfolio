import React from "react";

export default function Projects() {
  const projects = [
    {
      name: "Nrmal Web",
      github: "https://github.com/aku797473/nrmalweb.git",
      live: "https://aku797473.github.io/nrmalweb/",
      description:
        "Nrmal Web is a responsive and modern website built for showcasing personal or business content with clean layouts and smooth navigation."
    },
    {
      name: "Face Hand Gesture Recognizer",
      github: "https://github.com/aku797473/face-hand-gesture-recognixer.git",
      live: "https://aku797473.github.io/face-hand-gesture-recognixer/",
      description:
        "This project uses AI to recognize hand and face gestures in real-time, making it interactive and useful for learning or control applications."
    },
    {
      name: "Amit789 Portfolio",
      github: "https://github.com/aku797473/amit789.git",
      live: "https://aku797473.github.io/amit789/",
      description:
        "Amit789 is a personal portfolio website showcasing skills, projects, and experience with a focus on responsive design and user-friendly navigation."
    },
    {
      name: "Github3 Project",
      github: "https://github.com/aku797473/github3.git",
      live: "https://aku797473.github.io/github3/",
      description:
        "Github3 is a project demonstrating advanced GitHub integrations, project layouts, and frontend functionalities for creating interactive and practical applications."
    }
  ];

  return (
    // Full width background with linear gradient
    <div
      id="projects"
      className="w-full bg-gradient-to-r from-purple-700 via-indigo-700 to-pink-600 py-12"
    >
      {/* Centered content */}
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 text-white">
          My Projects
        </h1>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-xl shadow-md p-5 transform transition duration-400 hover:scale-105 hover:shadow-xl hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-500 cursor-pointer"
            >
              <h2 className="text-xl font-semibold mb-1 text-white">{project.name}</h2>
              <p className="text-gray-300 mb-3 text-sm">{project.description}</p>
              <div className="flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 text-sm bg-blue-600 rounded hover:bg-blue-700 transition"
                >
                  GitHub
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 text-sm bg-green-600 rounded hover:bg-green-700 transition"
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
