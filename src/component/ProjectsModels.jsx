// import { useEffect } from "react";
// import { motion } from "framer-motion";
// import { FaTimes, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// export default function ProjectsModels({ project, onClose }) {
//   // Disable background scroll
//   useEffect(() => {
//     document.body.style.overflow = "hidden";
//     return () => (document.body.style.overflow = "auto");
//   }, []);

//   // ESC to close
//   useEffect(() => {
//     const escClose = (e) => e.key === "Escape" && onClose();
//     window.addEventListener("keydown", escClose);
//     return () => window.removeEventListener("keydown", escClose);
//   }, [onClose]);

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
//       <motion.div
//         initial={{ opacity: 0, scale: 0.9 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.3 }}
//         className="bg-white dark:bg-gray-900 rounded-xl shadow-xl max-w-3xl w-full overflow-hidden relative"
//       >
//         {/* CLOSE */}
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition"
//         >
//           <FaTimes size={26} />
//         </button>

//         {/* IMAGE */}
//         <img
//           src={project.image}
//           alt={project.title}
//           className="w-full h-64 object-cover"
//         />

//         {/* CONTENT */}
//         <div className="p-6">
//           <h3 className="text-2xl font-bold mb-3">
//             {project.title}
//           </h3>

//           <p className="text-gray-600 dark:text-gray-300 mb-6">
//             {project.description}
//           </p>

//           <div className="flex gap-4">
//             <a
//               href={project.live}
//               target="_blank"
//               rel="noreferrer"
//               className="flex items-center gap-2 px-5 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition"
//             >
//               <FaExternalLinkAlt />
//               Live Demo
//             </a>

//             <a
//               href={project.github}
//               target="_blank"
//               rel="noreferrer"
//               className="flex items-center gap-2 px-5 py-2 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
//             >
//               <FaGithub />
//               GitHub
//             </a>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// }
/*New changes in the file*/
//
// import { motion } from "framer-motion";
// import { FaTimes } from "react-icons/fa";

// export default function ProjectsModels({ onClose, children }) {
//   return (
//     <div
//       onClick={onClose}
//       className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4"
//     >
//       <motion.div
//         onClick={(e) => e.stopPropagation()}
//         initial={{ opacity: 0, scale: 0.9 }}
//         animate={{ opacity: 1, scale: 1 }}
//         className="bg-white dark:bg-gray-900 rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto relative"
//       >
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
//         >
//           <FaTimes size={26} />
//         </button>

//         {/* 🔥 IMPORTANT */}
//         {children}
//       </motion.div>
//     </div>
//   );
// }
/*New changes in the file*/
import { motion } from "framer-motion";
import { FaTimes, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function ProjectsModal({ project, onClose, children }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-gray-900 max-w-2xl w-full rounded-xl p-6 relative"
      >
        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
        >
          <FaTimes size={20} />
        </button>

        <img
          src={project.image}
          alt={project.title}
          className="rounded-lg mb-5"
        />

        <h3 className="text-2xl font-bold mb-2">{project.title}</h3>

        {/* TECH */}
        <div className="flex gap-3 text-xl text-cyan-500 mb-4">
          {project.tech.map((t, i) => (
            <span key={i}>{t.icon}</span>
          ))}
        </div>

        {/* FEATURES */}
        <h4 className="font-semibold mb-2">Key Features</h4>
        <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 mb-6 space-y-1">
          {project.features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>

        {/* LINKS */}
        <div className="flex gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <FaGithub /> GitHub
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-700"
          >
            <FaExternalLinkAlt /> Live Demo
          </a>
        </div>
      </motion.div>
    </div>
  );
}
