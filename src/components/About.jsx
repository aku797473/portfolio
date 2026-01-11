import { FaJava, FaCss3Alt, FaHtml5, FaJs, FaReact, FaDatabase } from "react-icons/fa";
import { SiCplusplus, SiTailwindcss, SiRedux, SiReactrouter } from "react-icons/si";

export default function About() {
  const skillList = [
    { name: "Java", icon: <FaJava size={40} className="text-orange-600" /> },
    { name: "C++", icon: <SiCplusplus size={40} className="text-blue-500" /> },
    { name: "HTML", icon: <FaHtml5 size={40} className="text-orange-500" /> },
    { name: "CSS", icon: <FaCss3Alt size={40} className="text-blue-600" /> },
    { name: "JavaScript", icon: <FaJs size={40} className="text-yellow-400" /> },
    { name: "ReactJS", icon: <FaReact size={40} className="text-blue-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={40} className="text-teal-400" /> },
    { name: "Redux", icon: <SiRedux size={40} className="text-purple-600" /> },
    { name: "React Router", icon: <SiReactrouter size={40} className="text-pink-500" /> },
    { name: "SQL", icon: <FaDatabase size={40} className="text-indigo-400" /> },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center px-6 py-20 
                 bg-gradient-to-r from-purple-700 via-indigo-700 to-pink-600 text-white"
    >
      {/* Heading */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-center">
        About Me
      </h1>

      {/* Subheading */}
      <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-200 mb-6 text-center">
        Frontend Developer | Passionate Coder
      </h2>

      {/* Description */}
      <p className="max-w-3xl text-gray-200 text-base sm:text-lg md:text-xl mb-12 text-center">
        Hello! I’m <strong>Amit Kumar Mishra</strong>, a passionate frontend developer with a strong 
        foundation in programming and web technologies. I started my journey with learning <FaJava className="inline text-orange-600 mx-1" /> Java 
        and <SiCplusplus className="inline text-blue-500 mx-1" /> C++, which taught me the importance of problem-solving, logical thinking, 
        and object-oriented programming. Over time, I transitioned into web development, mastering <FaHtml5 className="inline text-orange-500 mx-1" /> HTML, 
        <FaCss3Alt className="inline text-blue-600 mx-1" /> CSS, and <FaJs className="inline text-yellow-400 mx-1" /> JavaScript to build 
        interactive and dynamic web applications. I enjoy working with <FaReact className="inline text-blue-400 mx-1" /> ReactJS and <SiTailwindcss className="inline text-teal-400 mx-1" /> Tailwind CSS 
        to create responsive and visually appealing designs. I also have experience with <SiRedux className="inline text-purple-600 mx-1" /> Redux 
        for state management, <SiReactrouter className="inline text-pink-500 mx-1" /> React Router for navigation, 
        and <FaDatabase className="inline text-indigo-400 mx-1" /> SQL for backend data operations. My goal is to 
        combine creativity and technology to deliver smooth, high-performance user experiences while continuously 
        learning and exploring new tools and frameworks to expand my skillset. I am driven by curiosity, 
        attention to detail, and a desire to make web applications that are not only functional but also 
        enjoyable to use.
      </p>

      {/* Skills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 justify-items-center">
        {skillList.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center gap-2 hover:scale-110 transition-transform"
          >
            {skill.icon}
            <span className="text-gray-200">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
