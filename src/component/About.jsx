// import { motion } from "framer-motion";

// export default function About() {
//   return (
//     <section
//       id="about"
//       className="py-20 px-6 bg-gray-50 dark:bg-gray-900"
//     >
//       <div className="max-w-5xl mx-auto">
//         {/* Section Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//           className="text-center"
//         >
//           <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
//             About Me
//           </h2>
//           <p className="mt-3 text-gray-600 dark:text-gray-400">
//             Frontend Developer | React | UI/UX Focused
//           </p>
//         </motion.div>

//         {/* Content */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ delay: 0.2, duration: 0.6 }}
//           viewport={{ once: true }}
//           className="mt-10 text-lg text-gray-700 dark:text-gray-300 leading-relaxed"
//         >
//           <p>
//             I am a <strong>frontend developer</strong> specializing in building
//             responsive, accessible, and performance-optimized web applications
//             using <strong>React.js</strong>. I enjoy translating UI/UX designs
//             into clean, maintainable code and creating smooth user experiences.
//           </p>

//           <p className="mt-4">
//             As a fresher, I have worked on multiple real-world projects such as a
//             <strong> News Application</strong> and an
//             <strong> E-Commerce platform (Baba Ki Dukaan)</strong>, where I
//             implemented reusable components, API integration, routing, and state
//             management.
//           </p>

//           <p className="mt-4">
//             I am continuously improving my skills in modern frontend tools,
//             performance optimization, and best practices. I am looking for an
//             opportunity where I can contribute, learn from experienced
//             developers, and grow as a professional frontend engineer.
//           </p>
//         </motion.div>

//         {/* Quick Highlights */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3, duration: 0.6 }}
//           viewport={{ once: true }}
//           className="mt-12 grid md:grid-cols-3 gap-6 text-center"
//         >
//           <div className="p-6 rounded-lg bg-white dark:bg-gray-800 shadow">
//             <h3 className="text-xl font-semibold text-cyan-500">Frontend</h3>
//             <p className="mt-2 text-gray-600 dark:text-gray-400">
//               React, JavaScript, HTML, CSS, Tailwind
//             </p>
//           </div>

//           <div className="p-6 rounded-lg bg-white dark:bg-gray-800 shadow">
//             <h3 className="text-xl font-semibold text-cyan-500">Projects</h3>
//             <p className="mt-2 text-gray-600 dark:text-gray-400">
//               News App, E-Commerce App, Portfolio
//             </p>
//           </div>

//           <div className="p-6 rounded-lg bg-white dark:bg-gray-800 shadow">
//             <h3 className="text-xl font-semibold text-cyan-500">Goal</h3>
//             <p className="mt-2 text-gray-600 dark:text-gray-400">
//               Frontend Developer / React Developer
//             </p>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }
/*New changes in the file*/
import { motion } from "framer-motion";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
} from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiExpress } from "react-icons/si";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-6xl mx-auto">

        {/* ===== HEADING ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
            About Me
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Front-End / MERN Stack Developer • React • UI-Focused
          </p>
        </motion.div>

        {/* ===== ABOUT CONTENT ===== */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-10 max-w-4xl mx-auto text-lg text-gray-700 dark:text-gray-300 leading-relaxed space-y-5"
        >
          <p>
            I am a <strong>passionate and detail-oriented Front-End / MERN Stack Developer</strong> with
            hands-on experience in building modern, responsive, and user-centric
            web applications. I specialize in <strong>React.js</strong>,
            <strong> JavaScript</strong>, and <strong>Tailwind CSS</strong>, with a
            strong focus on clean code, reusable components, and performance optimization.
          </p>

          <p>
            I have built real-world projects including a
            <strong> News Application</strong> and an
            <strong> E-Commerce platform (Baba Ki Dukaan)</strong>, where I worked
            on API integration, routing, state management, and scalable UI
            architecture.
          </p>

          <p>
            I enjoy turning complex problems into simple and elegant digital
            solutions and continuously learning modern tools and best practices
            to deliver high-quality frontend experiences.
          </p>
        </motion.div>

        {/* ===== STATS COUNTERS ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          {[
            { label: "Projects Built", value: "5+" },
            { label: "Technologies Used", value: "10+" },
            { label: "Months of Practice", value: "6+" },
            { label: "Reusable Components", value: "30+" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-3xl font-bold text-cyan-500">
                {item.value}
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* ===== TECH STACK ===== */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-semibold text-center mb-8 text-gray-800 dark:text-white">
            Tech Stack
          </h3>

          <div className="flex flex-wrap justify-center gap-10 text-4xl text-gray-600 dark:text-gray-300">
            <FaHtml5 className="hover:text-orange-500 transition" />
            <FaCss3Alt className="hover:text-blue-500 transition" />
            <FaJs className="hover:text-yellow-500 transition" />
            <FaReact className="hover:text-cyan-500 transition" />
            <SiTailwindcss className="hover:text-sky-400 transition" />
            <FaNodeJs className="hover:text-green-500 transition" />
            <SiExpress className="hover:text-gray-500 transition" />
            <SiMongodb className="hover:text-green-600 transition" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
