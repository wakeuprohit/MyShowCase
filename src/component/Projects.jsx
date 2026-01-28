// import { useState } from "react";
// import ProjectsModels from "./ProjectsModels";
// import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

// export default function Projects() {
//   const [activeProject, setActiveProject] = useState(null);

//   const projects = [
//     {
//       title: "News App",
//       description:
//         "React-based news application using public APIs with category filtering and clean UI.",
//       image: "/projects/news.png",
//       live: "https://your-news-app.netlify.app",
//       github: "https://github.com/yourusername/news-app",
//     },
//     {
//       title: "Baba Ki Dukaan",
//       description:
//         "E-commerce frontend with product listing, cart UI, and responsive design.",
//       image: "/projects/baba.png",
//       live: "https://baba-ki-dukaan.netlify.app",
//       github: "https://github.com/yourusername/baba-ki-dukaan",
//     },
//     {
//       title: "ShowProduct",
//       description:
//         "Product showcase app with get the api from dumy api and filtering, sorting, and detailed views use bootstrap for style i also use Redux of theme management in React.",
//       image: "/projects/baba.png",
//       live: "https://baba-ki-dukaan.netlify.app",
//       github: "https://github.com/yourusername/baba-ki-dukaan",
//     },
//   ];

//   return (
//     <section
//       id="projects"
//       className="min-h-screen px-6 py-20 bg-gray-50 dark:bg-gray-900"
//     >
//       <h2 className="text-4xl font-bold text-center mb-4 text-gray-800 dark:text-white">
//         Projects
//       </h2>

//       <p className="text-center text-gray-500 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
//         A selection of frontend projects showcasing React, UI design, and
//         real-world application structure.
//       </p>

//       <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
//         {projects.map((project, i) => (
//           <div
//             key={i}
//             className="bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition overflow-hidden group"
//           >
//             {/* IMAGE */}
//             <div className="overflow-hidden">
//               <img
//                 src={project.image}
//                 alt={project.title}
//                 className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
//               />
//             </div>

//             {/* CONTENT */}
//             <div className="p-5">
//               <h3 className="text-xl font-semibold mb-2">{project.title}</h3>

//               <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
//                 {project.description}
//               </p>

//               <div className="flex items-center justify-between">
//                 <button
//                   onClick={() => setActiveProject(project)}
//                   className="text-cyan-500 font-medium hover:underline"
//                 >
//                   View Details
//                 </button>

//                 <div className="flex gap-3 text-gray-500">
//                   <a
//                     href={project.github}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="hover:text-black dark:hover:text-white"
//                   >
//                     <FaGithub />
//                   </a>
//                   <a
//                     href={project.live}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="hover:text-cyan-500"
//                   >
//                     <FaExternalLinkAlt />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* MODAL */}
//       {activeProject && (
//         <ProjectsModels
//           project={activeProject}
//           onClose={() => setActiveProject(null)}
//         />
//       )}
//     </section>
//   );
// }
// New changes in the file
import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import {
  FaReact,
  FaBootstrap,
} from "react-icons/fa";
import {
  SiRedux,
  SiTailwindcss,
  SiJavascript,
} from "react-icons/si";
import ProjectsModels from "./ProjectsModels";

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  const projects = [
    {
      title: "News App",
      shortDesc: "React news app using public APIs with category filtering.",
      image: "/projects/news.png",
      live: "https://your-news-app.netlify.app",
      github: "https://github.com/yourusername/news-app",
      tech: [
        { name: "React", icon: <FaReact /> },
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "Tailwind", icon: <SiTailwindcss /> },
      ],
      features: [
        "Category-wise news filtering",
        "Responsive UI",
        "API-based data fetching",
        "Clean component structure",
      ],
    },
    {
      title: "Baba Ki Dukaan",
      shortDesc: "E-commerce frontend with cart and product listing.",
      image: "/projects/baba.png",
      live: "https://baba-ki-dukaan.netlify.app",
      github: "https://github.com/yourusername/baba-ki-dukaan",
      tech: [
        { name: "React", icon: <FaReact /> },
        { name: "Redux", icon: <SiRedux /> },
        { name: "Bootstrap", icon: <FaBootstrap /> },
      ],
      features: [
        "Product listing UI",
        "Cart UI & state handling",
        "Mobile responsive design",
        "Component reusability",
      ],
    },
    {
      title: "ShowProduct",
      shortDesc:
        "Product showcase using dummy API with filtering and sorting.",
      image: "/projects/showproduct.png",
      live: "https://showproduct.netlify.app",
      github: "https://github.com/yourusername/showproduct",
      tech: [
        { name: "React", icon: <FaReact /> },
        { name: "Redux", icon: <SiRedux /> },
        { name: "Bootstrap", icon: <FaBootstrap /> },
      ],
      features: [
        "API-based product fetch",
        "Sorting & filtering",
        "Theme management with Redux",
        "Clean UI using Bootstrap",
      ],
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-20 bg-gray-50 dark:bg-gray-900"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="text-4xl font-bold text-gray-800 dark:text-white">
          Projects
        </h2>
        <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Real-world React projects demonstrating UI design, state management,
          and scalable frontend architecture.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-xl transition overflow-hidden"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">
                {project.title}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                {project.shortDesc}
              </p>

              {/* TECH ICONS */}
              <div className="flex gap-3 text-lg mb-4 text-cyan-500">
                {project.tech.map((t, i) => (
                  <span key={i} title={t.name}>
                    {t.icon}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setActiveProject(project)}
                  className="text-cyan-600 font-medium hover:underline"
                >
                  View Details
                </button>

                <div className="flex gap-4 text-gray-500">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <FaGithub />
                  </a>
                  <a href={project.live} target="_blank" rel="noreferrer">
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {activeProject && (
        <ProjectsModels
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
