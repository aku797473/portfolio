export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-slate-950 to-slate-900 pt-[96px]"
    >
      {/* Profile Image */}
      <img
        src="profile.jpg"
        alt="Amit Kumar Mishra"
        className="w-36 h-36 sm:w-44 sm:h-44 rounded-full object-cover border-4 border-indigo-500 shadow-lg mb-6 hover:scale-105 transition duration-300"
      />

      {/* Main Heading */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
        Hi, I’m <span className="text-indigo-400">Amit Kumar Mishra</span>
      </h1>

      {/* Subheading */}
      <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-200 mb-6">
        Frontend Developer | <span className="text-cyan-400">React & Tailwind CSS</span>
      </h2>

      {/* Description */}
      <p className="max-w-md sm:max-w-xl md:max-w-2xl text-gray-300 text-base sm:text-lg md:text-xl mb-8">
        I love crafting interactive and responsive websites. My focus is on clean
        interfaces, smooth animations, and engaging user experiences. I enjoy
        turning ideas into reality using <span className="text-cyan-400">React, Tailwind CSS</span>, and modern web technologies.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
        <a
          href="#projects"
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-lg transition"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="border border-cyan-400 hover:bg-cyan-400 hover:text-white px-6 py-3 rounded-lg text-white transition"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
