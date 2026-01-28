// import { motion } from "framer-motion";

// export default function Experience() {
//   const experiences = [
//     {
//       role: "Front-End Developer (Intern)",
//       company: "Self Projects / Freelance",
//       duration: "Oct 2023 – Present",
//       description: [
//         "Built responsive and accessible user interfaces using React.js and Tailwind CSS.",
//         "Developed reusable components and optimized rendering performance.",
//         "Integrated REST APIs and handled client-side state management.",
//         "Implemented dark/light theme toggle and smooth UI animations.",
//       ],
//     },
//     {
//       role: "Project-Based Learning",
//       company: "Personal Portfolio & Practice Apps",
//       duration: "2022 – 2023",
//       description: [
//         "Created multiple front-end projects including News App and E-commerce App (Baba Ki Dukaan).",
//         "Used modern JavaScript (ES6+), React Hooks, and component-based architecture.",
//         "Focused on clean code, SEO basics, and performance optimization.",
//       ],
//     },
//   ];

//   return (
//     <section className="min-h-screen bg-white dark:bg-gray-900 px-4 py-16" id="experience">
//       <div className="max-w-5xl mx-auto">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12"
//         >
//           Experience
//         </motion.h2>

//         <div className="space-y-8">
//           {experiences.map((exp, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//               viewport={{ once: true }}
//               className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow-md"
//             >
//               <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">
//                 {exp.role}
//               </h3>

//               <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//                 {exp.company} • {exp.duration}
//               </p>

//               <ul className="list-disc list-inside mt-4 space-y-2 text-gray-700 dark:text-gray-300">
//                 {exp.description.map((item, i) => (
//                   <li key={i}>{item}</li>
//                 ))}
//               </ul>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// New changes in the file
// import { motion } from "framer-motion";
// import { FaBriefcase, FaStar, FaCalendarAlt } from "react-icons/fa";

// export default function Experience() {
//   const experiences = [
//     {
//       role: "Front-End Developer (Intern)",
//       company: "Soft-Mind Infotech",
//       duration: "Apr 2025 – Jun 2025",
//       description: [
//         "Developed modern, responsive web applications using React.js and Tailwind CSS.",
//         "Optimized UI/UX for performance, accessibility, and cross-browser compatibility.",
//         "Collaborated with senior developers to implement new features and maintain code quality.",
//         "Integrated third-party APIs and managed client-side state efficiently.",
//       ],
//       icon: <FaBriefcase className="w-6 h-6 text-blue-500" />,
//     },
//     {
//       role: "MERN Stack Developer Trainee",
//       company: "Ducat Institute of Technology",
//       duration: "Jul 2025 – Present",
//       description: [
//         "Designed and implemented full-stack applications using MongoDB, Express.js, React.js, and Node.js.",
//         "Built secure RESTful APIs and managed data interactions efficiently.",
//         "Focused on modular code, scalability, and real-world project problem-solving.",
//         "Gained hands-on experience in project deployment, CI/CD pipelines, and team collaboration.",
//       ],
//       icon: <FaStar className="w-6 h-6 text-green-500" />,
//     },
//   ];

//   return (
//     <section
//       className="min-h-screen bg-white dark:bg-gray-900 px-6 py-16"
//       id="experience"
//     >
//       <div className="max-w-5xl mx-auto">
//         {/* Heading */}
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-16"
//         >
//           My Experience
//         </motion.h2>

//         {/* Experience Cards */}
//         <div className="space-y-10">
//           {experiences.map((exp, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.2 }}
//               viewport={{ once: true }}
//               className="flex flex-col md:flex-row md:items-start gap-6 bg-gray-100 dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:scale-105 transition-transform duration-300"
//             >
//               {/* Icon */}
//               <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 bg-white dark:bg-gray-900 rounded-full shadow-md">
//                 {exp.icon}
//               </div>

//               {/* Content */}
//               <div>
//                 <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">
//                   {exp.role}
//                 </h3>
//                 <p className="flex items-center text-gray-600 dark:text-gray-400 mt-1 gap-2">
//                   <FaCalendarAlt /> {exp.company} • {exp.duration}
//                 </p>
//                 <ul className="list-disc list-inside mt-4 space-y-2 text-gray-700 dark:text-gray-300">
//                   {exp.description.map((item, i) => (
//                     <li key={i}>{item}</li>
//                   ))}
//                 </ul>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// import { motion } from "framer-motion";
// import { FaBriefcase, FaStar } from "react-icons/fa";

// export default function ExperienceTimeline() {
//   const experiences = [
//     {
//       role: "Front-End Developer (Intern)",
//       company: "Soft-Mind Infotech",
//       duration: "Apr 2025 – Jun 2025",
//       description: [
//         "Developed modern, responsive web applications using React.js and Tailwind CSS.",
//         "Optimized UI/UX for performance, accessibility, and cross-browser compatibility.",
//         "Collaborated with senior developers to implement new features and maintain code quality.",
//         "Integrated third-party APIs and managed client-side state efficiently.",
//       ],
//       icon: <FaBriefcase className="w-6 h-6 text-white" />,
//       color: "bg-blue-500",
//     },
//     {
//       role: "MERN Stack Developer Trainee",
//       company: "Ducat Institute of Technology",
//       duration: "Jul 2025 – Present",
//       description: [
//         "Designed and implemented full-stack applications using MongoDB, Express.js, React.js, and Node.js.",
//         "Built secure RESTful APIs and managed data interactions efficiently.",
//         "Focused on modular code, scalability, and real-world project problem-solving.",
//         "Gained hands-on experience in project deployment, CI/CD pipelines, and team collaboration.",
//       ],
//       icon: <FaStar className="w-6 h-6 text-white" />,
//       color: "bg-green-500",
//     },
//   ];

//   return (
//     <section
//       className="min-h-screen bg-white dark:bg-gray-900 px-6 py-16"
//       id="experience"
//     >
//       <div className="max-w-4xl mx-auto relative">
//         {/* Timeline vertical line */}
//         <div className="absolute left-5 md:left-1/2 transform -translate-x-1/2 h-full border-l-2 border-gray-300 dark:border-gray-700"></div>

//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-16"
//         >
//           My Experience
//         </motion.h2>

//         <div className="space-y-16">
//           {experiences.map((exp, index) => {
//             const isLeft = index % 2 === 0;
//             return (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.2 }}
//                 viewport={{ once: true }}
//                 className={`relative md:w-1/2 ${
//                   isLeft
//                     ? "md:left-0 md:pr-12 md:text-right"
//                     : "md:left-1/2 md:pl-12 md:text-left"
//                 }`}
//               >
//                 {/* Icon circle */}
//                 <div
//                   className={`absolute top-0 md:top-1/2 transform -translate-y-1/2 -left-8 md:-left-8 md:translate-x-0 ${
//                     !isLeft && "md:-right-8 md:left-auto"
//                   } w-12 h-12 rounded-full flex items-center justify-center ${
//                     exp.color
//                   } shadow-lg`}
//                 >
//                   {exp.icon}
//                 </div>

//                 {/* Card */}
//                 <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
//                   <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">
//                     {exp.role}
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-400 mt-1">
//                     {exp.company} • {exp.duration}
//                   </p>
//                   <ul className="list-disc list-inside mt-4 space-y-2 text-gray-700 dark:text-gray-300">
//                     {exp.description.map((item, i) => (
//                       <li key={i}>{item}</li>
//                     ))}
//                   </ul>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }
// import { motion } from "framer-motion";
// import { FaBriefcase, FaStar } from "react-icons/fa";
// import dayjs from "dayjs"; // to calculate durations

// export default function ExperienceTimelineProgress() {
//   // Experience data with start/end dates
//   const experiences = [
//     {
//       role: "Front-End Developer (Intern)",
//       company: "Soft-Mind Infotech",
//       start: "2025-04-01",
//       end: "2025-06-30",
//       description: [
//         "Developed modern, responsive web applications using React.js and Tailwind CSS.",
//         "Optimized UI/UX for performance, accessibility, and cross-browser compatibility.",
//         "Collaborated with senior developers to implement new features and maintain code quality.",
//         "Integrated third-party APIs and managed client-side state efficiently.",
//       ],
//       icon: <FaBriefcase className="w-6 h-6 text-white" />,
//       color: "bg-blue-500",
//     },
//     {
//       role: "MERN Stack Developer Trainee",
//       company: "Ducat Institute of Technology",
//       start: "2025-07-01",
//       end: dayjs().format("YYYY-MM-DD"), // ongoing experience
//       description: [
//         "Designed and implemented full-stack applications using MongoDB, Express.js, React.js, and Node.js.",
//         "Built secure RESTful APIs and managed data interactions efficiently.",
//         "Focused on modular code, scalability, and real-world project problem-solving.",
//         "Gained hands-on experience in project deployment, CI/CD pipelines, and team collaboration.",
//       ],
//       icon: <FaStar className="w-6 h-6 text-white" />,
//       color: "bg-green-500",
//     },
//   ];

//   // Calculate duration in months
//   const totalMonths = experiences.reduce((sum, exp) => {
//     const start = dayjs(exp.start);
//     const end = dayjs(exp.end);
//     return sum + end.diff(start, "month") + 1;
//   }, 0);

//   return (
//     <section className="min-h-screen bg-white dark:bg-gray-900 px-6 py-16" id="experience">
//       <div className="max-w-4xl mx-auto relative">
//         {/* Timeline vertical line */}
//         <div className="absolute left-5 md:left-1/2 transform -translate-x-1/2 h-full border-l-2 border-gray-300 dark:border-gray-700"></div>

//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-16"
//         >
//           My Experience
//         </motion.h2>

//         <div className="space-y-0">
//           {experiences.map((exp, index) => {
//             const start = dayjs(exp.start);
//             const end = dayjs(exp.end);
//             const months = end.diff(start, "month") + 1;
//             const ratio = (months / totalMonths) * 100; // % of total timeline height

//             const isLeft = index % 2 === 0;
//             return (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.2 }}
//                 viewport={{ once: true }}
//                 style={{ marginBottom: `${ratio}px` }}
//                 className={`relative md:w-1/2 ${
//                   isLeft ? "md:left-0 md:pr-12 md:text-right" : "md:left-1/2 md:pl-12 md:text-left"
//                 }`}
//               >
//                 {/* Icon circle */}
//                 <div
//                   className={`absolute top-0 md:top-1/2 transform -translate-y-1/2 -left-8 md:-left-8 md:translate-x-0 ${
//                     !isLeft && "md:-right-8 md:left-auto"
//                   } w-12 h-12 rounded-full flex items-center justify-center ${exp.color} shadow-lg`}
//                 >
//                   {exp.icon}
//                 </div>

//                 {/* Card */}
//                 <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
//                   <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">{exp.role}</h3>
//                   <p className="text-gray-600 dark:text-gray-400 mt-1">
//                     {exp.company} • {start.format("MMM YYYY")} – {end.format("MMM YYYY")}
//                   </p>
//                   <ul className="list-disc list-inside mt-4 space-y-2 text-gray-700 dark:text-gray-300">
//                     {exp.description.map((item, i) => (
//                       <li key={i}>{item}</li>
//                     ))}
//                   </ul>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }
import { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { FaBriefcase, FaStar } from "react-icons/fa";
import dayjs from "dayjs";

export default function ExperienceProgressTimeline() {
  const experiences = [
    {
      role: "Front-End Developer (Intern)",
      company: "Soft-Mind Infotech",
      start: "2025-04-01",
      end: "2025-06-30",
      description: [
        "Developed modern, responsive web applications using React.js and Tailwind CSS.",
        "Optimized UI/UX for performance, accessibility, and cross-browser compatibility.",
        "Collaborated with senior developers to implement new features and maintain code quality.",
        "Integrated third-party APIs and managed client-side state efficiently.",
      ],
      icon: <FaBriefcase className="w-6 h-6 text-white" />,
      color: "bg-blue-500",
    },
    {
      role: "MERN Stack Developer Trainee",
      company: "Ducat Institute of Technology",
      start: "2025-07-01",
      end: dayjs().format("YYYY-MM-DD"), // ongoing
      description: [
        "Designed and implemented full-stack applications using MongoDB, Express.js, React.js, and Node.js.",
        "Built secure RESTful APIs and managed data interactions efficiently.",
        "Focused on modular code, scalability, and real-world project problem-solving.",
        "Gained hands-on experience in project deployment, CI/CD pipelines, and team collaboration.",
      ],
      icon: <FaStar className="w-6 h-6 text-white" />,
      color: "bg-green-500",
    },
  ];

  // Calculate total months
  const totalMonths = experiences.reduce((sum, exp) => {
    const start = dayjs(exp.start);
    const end = dayjs(exp.end);
    return sum + end.diff(start, "month") + 1;
  }, 0);

  // Refs for in-view detection
  const containerRef = useRef(null);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrolled = Math.min(
        1,
        Math.max(0, (windowHeight - rect.top) / (rect.height + windowHeight))
      );
      setScrollRatio(scrolled);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="min-h-screen bg-white dark:bg-gray-900 px-6 py-16" id="experience">
      <div className="max-w-4xl mx-auto relative" ref={containerRef}>
        <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-16">
          My Experience
        </h2>

        {/* Progress bar */}
        <div className="absolute left-5 md:left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-300 dark:bg-gray-700">
          <motion.div
            style={{ scaleY: scrollRatio }}
            className="origin-top w-full bg-blue-500 dark:bg-green-500"
          />
        </div>

        <div className="space-y-16 relative">
          {experiences.map((exp, index) => {
            const start = dayjs(exp.start);
            const end = dayjs(exp.end);
            const months = end.diff(start, "month") + 1;
            const ratio = (months / totalMonths) * 100;

            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative md:w-1/2 ${
                  isLeft ? "md:left-0 md:pr-12 md:text-right" : "md:left-1/2 md:pl-12 md:text-left"
                }`}
                style={{ marginBottom: `${ratio}px` }}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute top-0 md:top-1/2 transform -translate-y-1/2 -left-8 md:-left-8 md:translate-x-0 ${
                    !isLeft && "md:-right-8 md:left-auto"
                  } w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${exp.color}`}
                >
                  {exp.icon}
                </div>

                {/* Card */}
                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">
                    {exp.role}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    {exp.company} • {start.format("MMM YYYY")} – {end.format("MMM YYYY")}
                  </p>
                  <ul className="list-disc list-inside mt-4 space-y-2 text-gray-700 dark:text-gray-300">
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
