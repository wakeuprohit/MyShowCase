// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { useState } from "react";
// import ProjectsModal from "./ProjectsModels";
// import {
//   FaGithub,
//   FaLinkedin,
//   FaEnvelope,
//   FaDownload,
//   FaProjectDiagram,
// } from "react-icons/fa";

// export default function Home() {
//   const [showProjects, setShowProjects] = useState(false);
//   return (
//     <section
//       className="min-h-screen flex items-center bg-white dark:bg-gray-900 px-4"
//       id="home"
//     >
//       <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
//         {/* LEFT CONTENT */}
//         <motion.div
//           initial={{ opacity: 0, x: -40 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white leading-tight">
//             Hi, I’m <span className="text-cyan-500">Rohit Kumar</span>
//           </h1>

//           <h2 className="mt-4 text-xl md:text-2xl text-gray-600 dark:text-gray-300">
//             Front-End Developer (React.js)
//           </h2>

//           <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-xl">
//             I build modern, responsive, and performance-optimized web
//             applications using React, JavaScript, and Tailwind CSS. As a
//             fresher, I focus on clean code, real-world projects, and scalable UI
//             development.
//           </p>

//           {/* CTA BUTTONS */}
//           <div className="mt-8 flex gap-4 flex-wrap">
//             <button
//         onClick={() => setShowProjects(true)}
//         className="flex items-center gap-2 px-6 py-3 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition"
//       >
//         <FaProjectDiagram />
//         View Projects
//       </button>

//             <a
//               href="/resume.pdf"
//               download
//               className="flex items-center gap-2 px-6 py-3 border border-gray-400 dark:border-gray-600 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
//             >
//               <FaDownload />
//               Download Resume
//             </a>
//           </div>

//           {/* SOCIAL ICONS */}
//           <div className="mt-8 flex gap-6 text-2xl text-gray-600 dark:text-gray-400">
//             <a
//               href="https://github.com/yourusername"
//               target="_blank"
//               rel="noreferrer"
//               className="hover:text-cyan-500 transition"
//             >
//               <FaGithub />
//             </a>

//             <a
//               href="https://linkedin.com/in/yourusername"
//               target="_blank"
//               rel="noreferrer"
//               className="hover:text-cyan-500 transition"
//             >
//               <FaLinkedin />
//             </a>

//             <a
//               href="mailto:your@email.com"
//               className="hover:text-cyan-500 transition"
//             >
//               <FaEnvelope />
//             </a>
//           </div>
//         </motion.div>

//         {/* RIGHT IMAGE */}
//         <motion.div
//           initial={{ opacity: 0, x: 40 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6 }}
//           className="flex justify-center"
//         >
//           <img
//             src="/Rohit pic.jpeg"
//             alt="Rohit Kumar - Front-End Developer"
//             loading="lazy"
//             className="
//     w-52 h-52
//     md:w-80 md:h-80
//     rounded-full
//     object-cover
//     shadow-lg
//     border-4 border-cyan-500
//     mx-auto
//   "
//           />
//         </motion.div>
//       </div>
//        {showProjects && (
//         <ProjectsModal onClose={() => setShowProjects(false)} />
//       )}
//     </section>
//   );
// }
/*New changes in the file*/
// import { motion } from "framer-motion";
// import { useState, useEffect } from "react";
// import { useSearchParams } from "react-router-dom";
// import {
//   FaGithub,
//   FaLinkedin,
//   FaEnvelope,
//   FaDownload,
//   FaProjectDiagram,
// } from "react-icons/fa";
// import ProjectsModelHero from "./ProjectsModelHero";
// import Projects from "./Projects";

// export default function Hero() {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const [showProjects, setShowProjects] = useState(false);

//   // 🔹 URL → STATE
//   useEffect(() => {
//     if (searchParams.get("projects") === "true") {
//       setShowProjects(true);
//     }
//   }, [searchParams]);

//   // 🔹 OPEN MODAL
//   const openProjects = () => {
//     setSearchParams({ projects: "true" });
//     setShowProjects(true);
//   };

//   // 🔹 CLOSE MODAL
//   const closeProjects = () => {
//     setSearchParams({});
//     setShowProjects(false);
//   };

//   return (
//     <>
//       <section
//         id="home"
//         className="min-h-screen flex items-center bg-white dark:bg-gray-900 px-4"
//       >
//         <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
//           {/* LEFT */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             <h1 className="text-4xl md:text-5xl font-bold">
//               Hi, I’m <span className="text-cyan-500">Rohit Kumar</span>
//             </h1>

//             <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-xl">
//               Front-End Developer building modern React applications with clean
//               UI and scalable architecture.
//             </p>

//             <div className="mt-8 flex gap-4 flex-wrap">
//               <button
//                 onClick={openProjects}
//                 className="flex items-center gap-2 px-6 py-3 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition"
//               >
//                 <FaProjectDiagram />
//                 View Projects
//               </button>

//               <a
//                 href="/resume.pdf"
//                 download
//                 className="flex items-center gap-2 px-6 py-3 border rounded"
//               >
//                 <FaDownload />
//                 Resume
//               </a>
//             </div>

//             <div className="mt-8 flex gap-6 text-2xl text-gray-600">
//               <FaGithub />
//               <FaLinkedin />
//               <FaEnvelope />
//             </div>
//           </motion.div>

//           {/* RIGHT IMAGE */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.6 }}
//             className="flex justify-center"
//           >
//             <img
//               src="/Rohit pic.jpeg"
//               className="w-56 h-56 md:w-80 md:h-80 rounded-full border-4 border-cyan-500 object-cover"
//             />
//           </motion.div>
//         </div>
//       </section>

//       {/* MODAL */}
//       {showProjects && (
//         <ProjectsModelHero onClose={closeProjects}>
//           <Projects />
//         </ProjectsModelHero>
//       )}
//     </>
//   );
// }
// import { motion } from "framer-motion";
// import { useState, useEffect } from "react";
// import { useSearchParams } from "react-router-dom";
// import {
//   FaGithub,
//   FaLinkedin,
//   FaEnvelope,
//   FaDownload,
//   FaProjectDiagram,
// } from "react-icons/fa";
// import ProjectsModelHero from "./ProjectsModelHero";
// import Projects from "./Projects";

// const name = "Rohit Kumar";

// export default function Hero() {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const [showProjects, setShowProjects] = useState(false);

//   // URL → STATE
//   useEffect(() => {
//     if (searchParams.get("projects") === "true") {
//       setShowProjects(true);
//     }
//   }, [searchParams]);

//   const openProjects = () => {
//     setSearchParams({ projects: "true" });
//     setShowProjects(true);
//   };

//   const closeProjects = () => {
//     setSearchParams({});
//     setShowProjects(false);
//   };

//   return (
//     <>
//       <section
//         id="home"
//         className="min-h-screen flex items-center bg-white dark:bg-gray-900 px-4"
//       >
//         <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
//           {/* LEFT */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             {/* Animated Name */}
//             <h1 className="text-4xl md:text-5xl font-bold flex flex-wrap">
//               Hi, I’m&nbsp;
//               <span className="text-cyan-500 flex">
//                 {name.split("").map((char, index) => (
//                   <motion.span
//                     key={index}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{
//                       delay: index * 0.08,
//                       duration: 0.3,
//                     }}
//                   >
//                     {char === " " ? "\u00A0" : char}
//                   </motion.span>
//                 ))}
//               </span>
//             </h1>

//             <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-xl">
//               Front-End Developer building modern React applications with clean
//               UI and scalable architecture.
//             </p>

//             {/* CTA */}
//             <div className="mt-8 flex gap-4 flex-wrap">
//               <button
//                 onClick={openProjects}
//                 className="flex items-center gap-2 px-6 py-3 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition"
//               >
//                 <FaProjectDiagram />
//                 View Projects
//               </button>

//               <a
//                 href="/resume.pdf"
//                 download
//                 className="flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
//               >
//                 <FaDownload />
//                 Resume
//               </a>
//             </div>

//             {/* SOCIAL ICONS WITH LINKS */}
//             <div className="mt-8 flex gap-6 text-2xl text-gray-600 dark:text-gray-400">
//               <a
//                 href="https://github.com/wakeuprohit"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="hover:text-cyan-500 transition"
//               >
//                 <FaGithub />
//               </a>

//               <a
//                 href="https://linkedin.com/in/wakeuprohitsingh"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="hover:text-cyan-500 transition"
//               >
//                 <FaLinkedin />
//               </a>

//               <a
//                 href="mailto:wakeuprohitsingh@gmail.com"
//                 className="hover:text-cyan-500 transition"
//                 target="_parent"
//                 rel="noreferrer"
//               >
//                 <FaEnvelope />
//               </a>
//             </div>
//           </motion.div>

//           {/* RIGHT IMAGE */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.6 }}
//             className="flex justify-center"
//           >
//             <img
//               src="/Rohit pic.jpeg"
//               alt="Rohit Kumar"
//               className="w-56 h-56 md:w-80 md:h-80 rounded-full border-4 border-cyan-500 object-cover shadow-lg"
//             />
//           </motion.div>
//         </div>
//       </section>

//       {/* PROJECT MODAL */}
//       {showProjects && (
//         <ProjectsModelHero onClose={closeProjects}>
//           <Projects />
//         </ProjectsModelHero>
//       )}
//     </>
//   );
// }
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaProjectDiagram,
} from "react-icons/fa";
import ProjectsModelHero from "./ProjectsModelHero";
import Projects from "./Projects";
import AnimatedText from "./ResusableComponent/AnimatedText";

// const name = "Rohit Kumar";

export default function Hero() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showProjects, setShowProjects] = useState(false);
  // const imageRef = useRef(null);

  // const { scrollYProgress } = useScroll({
  //   target: imageRef,
  //   offset: ["start end", "end start"],
  // });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -80]);
  useEffect(() => {
    if (searchParams.get("projects") === "true") {
      setShowProjects(true);
    }
  }, [searchParams]);

  const openProjects = () => {
    setSearchParams({ projects: "true" });
    setShowProjects(true);
  };

  const closeProjects = () => {
    setSearchParams({});
    setShowProjects(false);
  };

  return (
    <>
      <section
        id="home"
        className="
          min-h-screen
          pt-24 md:pt-28     /* navbar offset */
          px-4
          bg-white dark:bg-gray-900
          flex items-center
        "
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold flex flex-wrap justify-center md:justify-start ">
              <span className="inline-block align-baseline">Hi, I’m&nbsp;</span>
              <span className="text-cyan-500 relative inline-block min-w-[14ch] align-baseline">
                {/* {name.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: index * 0.06,
                      duration: 0.25,
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))} */}
                {/* <div style={{ display: "flex", gap: "4px" }}>
  {name.split("").map((char, i) => (
    <motion.span
      key={i}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: i * 0.05 }}
    >
      {char}
    </motion.span>
  ))}
</div> */}
                <AnimatedText
                  text={"Rohit Kumar"}
                  interval={3000}
                  stagger={0.05}
                  className=""
                />
              </span>
            </h1>

            <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-xl mx-auto md:mx-0">
              Front-End Developer building modern React applications with clean
              UI and scalable architecture.
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={openProjects}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition"
              >
                <FaProjectDiagram />
                View Projects
              </button>

              <a
                href="/resume.pdf"
                download
                className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                <FaDownload />
                Resume
              </a>
            </div>

            {/* SOCIALS */}
            <div className="mt-8 flex gap-6 text-2xl justify-center md:justify-start text-gray-600 dark:text-gray-400">
              <a
                href="https://github.com/wakeuprohit"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-500 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/wakeuprohitsingh"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-500 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:wakeuprohitsingh@gmail.com"
                className="hover:text-cyan-500 transition"
              >
                <FaEnvelope />
              </a>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          {/* <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <img
              src="/Rohit pic.jpeg"
              alt="Rohit Kumar"
              className="
                w-40 h-40
                sm:w-52 sm:h-52
                md:w-72 md:h-72
                rounded-full
                border-4 border-cyan-500
                object-cover
                shadow-lg
              "
            />
          </motion.div> */}
          {/*           
          <motion.div
            style={{ y }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center will-change-transform"
          >
            <img
              src="/Rohit pic.jpeg"
              alt="Rohit Kumar"
              className="
      w-40 h-40
      sm:w-52 sm:h-52
      md:w-72 md:h-72
      rounded-full
      border-4 border-cyan-500
      object-cover
      shadow-xl
    "
            />
          </motion.div> */}
          <motion.div
            style={{ y }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center items-center"
          >
            {/* ROTATING GRADIENT RING */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 8,
                ease: "linear",
              }}
              className="
      absolute
      w-44 h-44
      sm:w-56 sm:h-56
      md:w-80 md:h-80
      rounded-full
      bg-gradient-to-r
      from-cyan-500 via-blue-500 to-purple-500
      p-[3px]
    "
            >
              {/* INNER MASK */}
              <div className="w-full h-full rounded-full bg-white dark:bg-gray-900" />
            </motion.div>

            {/* IMAGE */}
            <img
              src="/Rohit pic.jpeg"
              alt="Rohit Kumar"
              className="
      relative z-10
      w-40 h-40
      sm:w-52 sm:h-52
      md:w-72 md:h-72
      rounded-full
      object-cover
      shadow-xl
    "
            />
          </motion.div>
        </div>
      </section>

      {/* PROJECT MODAL */}
      {showProjects && (
        <ProjectsModelHero onClose={closeProjects}>
          <Projects />
        </ProjectsModelHero>
      )}
    </>
  );
}
