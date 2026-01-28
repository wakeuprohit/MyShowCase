//
/*new changes in the file*/
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiRedux,
  SiVite,
} from "react-icons/si";

export default function Skills() {
  const skillGroups = [
    {
      title: "Frontend Development",
      skills: [
        { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
        { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
        {
          name: "JavaScript (ES6+)",
          icon: <FaJs className="text-yellow-400" />,
        },
        { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
        { name: "React Router", icon: <FaReact className="text-cyan-400" /> },
        {
          name: "Tailwind CSS",
          icon: <SiTailwindcss className="text-sky-400" />,
        },
        {
          name: "Redux (Basics)",
          icon: <SiRedux className="text-purple-500" />,
        },
      ],
    },
    {
      title: "MERN Stack (Learning & Practice)",
      skills: [
        { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
        { name: "Express.js", icon: <SiExpress className="text-gray-500" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
        { name: "REST APIs", icon: <FaNodeJs className="text-green-500" /> },
      ],
    },
    {
      title: "Tools & Best Practices",
      skills: [
        { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
        {
          name: "GitHub",
          icon: <FaGithub className="text-gray-700 dark:text-gray-300" />,
        },
        { name: "Vite", icon: <SiVite className="text-purple-400" /> },
        {
          name: "Responsive Design",
          icon: <FaCss3Alt className="text-blue-500" />,
        },
        { name: "SEO Basics", icon: <FaHtml5 className="text-orange-500" /> },
        {
          name: "Performance Optimization",
          icon: <FaReact className="text-cyan-400" />,
        },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen py-20 px-6 bg-white dark:bg-gray-900"
    >
      <div className="max-w-6xl mx-auto">
        {/* ===== HEADING ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
            Skills
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I use to build modern, scalable, and
            user-friendly web applications.
          </p>
        </motion.div>

        {/* ===== SKILL GROUPS ===== */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.skills.map((skill, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-4 text-gray-700 dark:text-gray-300"
                  >
                    <span className="text-2xl">{skill.icon}</span>
                    <span className="text-base">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
