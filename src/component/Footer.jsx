// import { motion } from "framer-motion";
// import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

// export default function Footer() {
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <motion.footer
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       viewport={{ once: true }}
//       className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 relative"
//     >
//       {/* Gradient Line */}

//       <div className="max-w-7xl mx-auto px-6 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
//           {/* Branding */}
//           <div className="text-center md:text-left">
//             <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
//               Rohit Kumar
//             </h2>
//             <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//               Front-End Developer · React.js · JavaScript
//             </p>

//             {/* Resume Button */}
//             <a
//               href="/resume.pdf"
//               download
//               className="inline-block mt-4 px-4 py-2 text-sm font-medium text-whitetext-cyan-500 rounded-md hover:bg-cyan-500 transition"
//             >
//               Download Resume
//             </a>
//           </div>

//           {/* Navigation Links */}
//           <div className="flex justify-center gap-6 text-sm">
//             {["Home", "About", "Projects", "Contact"].map((item) => (
//               <a
//                 key={item}
//                 href={`#${item.toLowerCase()}`}
//                 className="relative text-gray-600 dark:text-gray-400 font-medium group"
//               >
//                 {item}
//                 {/* Animated underline */}
//                 <span className="absolute left-0 -bottom-1 h-[2px] w-0text-cyan-500 transition-all duration-300 group-hover:w-full"></span>
//               </a>
//             ))}
//           </div>

//           {/* Social Icons */}
//           <div className="flex justify-center md:justify-end gap-5 text-xl text-gray-600 dark:text-gray-400">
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
//         </div>

//         {/* Bottom Text */}
//         <div className="mt-10 border-t border-gray-200 dark:border-gray-800 pt-4 text-center">
//           <p className="text-xs text-gray-500">
//             © {new Date().getFullYear()} Rohit Kumar. All rights reserved.
//           </p>
//         </div>
//       </div>

//       {/* Scroll To Top Button */}
//       <button
//         onClick={scrollToTop}
//         className="absolute right-6 bottom-6 p-3 rounded-full bg-cyan-500 text-white hover:bg-cyan-600 transition shadow-lg"
//         aria-label="Scroll to top"
//       >
//         <FaArrowUp />
//       </button>
//     </motion.footer>
//   );
// }
/*this new  */
// import { motion } from "framer-motion";
// import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

// export default function Footer() {
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <motion.footer
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.8 }}
//       viewport={{ once: true }}
//       className="relative bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 border-t border-gray-200 dark:border-gray-800 overflow-hidden"
//     >
//       {/* Wave SVG */}
//       <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180">
//         <svg
//           className="relative block w-full h-20 "
//           xmlns="http://www.w3.org/2000/svg"
//           viewBox="0 0 1200 120"
//           preserveAspectRatio="none"
//         >
//           <path
//             d="M321.39,56.56C182.08,86.79,66.62,96.55,0,100V0H1200V27.35C1030.46,44.79,898.33,67.12,767.47,60.27C648.36,53.9,526.45,15.1,409.91,6.16C355.58,2.41,299.06,16.97,321.39,56.56Z"
//             className="fill-gray-100 dark:fill-gray-900"
//           />
//         </svg>
//       </div>

//       <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
//         {/* Branding */}
//         <div className="text-center md:text-left">
//           <h2 className="text-2xl font-bold text-cyan-500 dark:text-gray-100">
//             Rohit Kumar
//           </h2>
//           <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//             Front-End Developer · React.js · JavaScript
//           </p>
//         </div>

//         {/* Social Icons with Animated Gradient */}
//         <div className="flex gap-6 text-2xl relative">
//           {[
//             { icon: <FaGithub />, href: "https://github.com/yourusername" },
//             {
//               icon: <FaLinkedin />,
//               href: "https://linkedin.com/in/yourusername",
//             },
//             { icon: <FaEnvelope />, href: "mailto:your@email.com" },
//           ].map((item, index) => (
//             <motion.a
//               key={index}
//               href={item.href}
//               target={item.href.includes("mailto") ? "_self" : "_blank"}
//               rel="noreferrer"
//               whileHover={{ scale: 1.3 }}
//               className="relative text-gray-600 dark:text-gray-400 transition-colors hover:text-cyan-500"
//             >
//               {item.icon}
//               {/* Gradient underline animation */}
//               <span className="absolute left-0 -bottom-1 h-1 w-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 transition-all duration-500 group-hover:w-full"></span>
//             </motion.a>
//           ))}
//         </div>
//       </div>

//       {/* Bottom Text */}
//       <div className="border-t border-gray-200 dark:border-gray-800 pt-4 text-center">
//         <p className="text-xs text-gray-500 dark:text-gray-400">
//           © {new Date().getFullYear()} Rohit Kumar. All rights reserved.
//         </p>
//       </div>

//       {/* Scroll To Top Button */}
//       <motion.button
//         onClick={scrollToTop}
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.95 }}
//         className="fixed right-6 bottom-6 p-4 rounded-full bg-cyan-500 text-white hover:bg-cyan-600 shadow-2xl transition-all z-50"
//         aria-label="Scroll to top"
//       >
//         <FaArrowUp />
//       </motion.button>
//     </motion.footer>
//   );
// }
// import { motion, useScroll, useTransform } from "framer-motion";
// import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

// export default function Footer() {
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };
//   const { scrollY } = useScroll();
//   const y = useTransform(scrollY, [0, 600], [0, -80]);

//   return (
//     <motion.footer
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.8 }}
//       viewport={{ once: true }}
//       className="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 border-t border-gray-200 dark:border-gray-800"
//     >
//       {/* Wave SVG */}
//       <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180">
//         <svg
//           className="relative block w-full h-20"
//           xmlns="http://www.w3.org/2000/svg"
//           viewBox="0 0 1200 120"
//           preserveAspectRatio="none"
//         >
//           <path
//             d="M321.39,56.56C182.08,86.79,66.62,96.55,0,100V0H1200V27.35C1030.46,44.79,898.33,67.12,767.47,60.27C648.36,53.9,526.45,15.1,409.91,6.16C355.58,2.41,299.06,16.97,321.39,56.56Z"
//             className="fill-gray-100 dark:fill-gray-900"
//           />
//         </svg>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
//         {/* Branding with Image */}
//         <div className="flex items-center gap-4 text-center md:text-left">
//           {/* Profile Image */}
//           {/* <img
//             src="./Rohit pic.jpeg"
//             alt="Rohit Kumar"
//             className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-4 border-cyan-500 shadow-lg"
//           /> */}
//           <div className="relative flex items-center justify-center">
//             {/* ROTATING GRADIENT RING */}
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{
//                 repeat: Infinity,
//                 duration: 12, // slower for footer
//                 ease: "linear",
//               }}
//               className="
//       absolute
//       w-24 h-24
//       rounded-full
//       bg-gradient-to-r
//       from-cyan-500 via-blue-500 to-purple-500
//       p-[2px]
//     "
//             >
//               <div className="w-full h-full rounded-full bg-white dark:bg-gray-950" />
//             </motion.div>

//             {/* IMAGE */}
//             <img
//               src="/Rohit pic.jpeg"
//               alt="Rohit Kumar"
//               className="
//       relative z-10
//       w-20 h-20
//       rounded-full
//       object-cover
//       shadow-lg
//     "
//             />
//           </div>

//           {/* Name + Role */}
//           <div>
//             <h2 className="text-2xl font-bold text-cyan-500 dark:text-cyan-500">
//               Rohit Kumar
//             </h2>
//             <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//               Front-End Developer · React.js · JavaScript
//             </p>
//           </div>
//         </div>

//         {/* Social Icons */}
//         <div className="flex gap-6 text-2xl">
//           {[
//             { icon: <FaGithub />, href: "https://github.com/yourusername" },
//             {
//               icon: <FaLinkedin />,
//               href: "https://linkedin.com/in/yourusername",
//             },
//             { icon: <FaEnvelope />, href: "mailto:your@email.com" },
//           ].map((item, index) => (
//             <motion.a
//               key={index}
//               href={item.href}
//               target={item.href.includes("mailto") ? "_self" : "_blank"}
//               rel="noreferrer"
//               whileHover={{ scale: 1.3 }}
//               className="text-gray-600 dark:text-gray-400 hover:text-cyan-500 transition-colors"
//             >
//               {item.icon}
//             </motion.a>
//           ))}
//         </div>
//       </div>

//       {/* Bottom Text */}
//       <div className="border-t border-gray-200 dark:border-gray-800 pt-4 text-center">
//         <p className="text-xs text-gray-500 dark:text-gray-400">
//           © {new Date().getFullYear()} Rohit Kumar. All rights reserved.
//         </p>
//       </div>

//       {/* Scroll To Top Button */}
//       <motion.button
//         onClick={scrollToTop}
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.95 }}
//         className="fixed right-6 bottom-6 p-4 rounded-full bg-cyan-500 text-white hover:bg-cyan-600 shadow-2xl transition-all z-50"
//         aria-label="Scroll to top"
//       >
//         <FaArrowUp />
//       </motion.button>
//     </motion.footer>
//   );
// }
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="
        relative
        bg-white dark:bg-gray-950
        text-gray-900 dark:text-gray-100
        border-t border-gray-200 dark:border-gray-800
        overflow-hidden
      "
    >
      {/* TOP WAVE (DECORATIVE, NO SCROLL BUG) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180 pointer-events-none">
        <svg
          className="block w-full h-20"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.56C182.08,86.79,66.62,96.55,0,100V0H1200V27.35C1030.46,44.79,898.33,67.12,767.47,60.27C648.36,53.9,526.45,15.1,409.91,6.16C355.58,2.41,299.06,16.97,321.39,56.56Z"
            className="fill-white dark:fill-gray-950"
          />
        </svg>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
        {" "}
        {/* Branding with Image */}
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="relative flex items-center justify-center">
            {/* ROTATING GRADIENT RING */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 12, // slower for footer
                ease: "linear",
              }}
              className="
      absolute
      w-24 h-24
      rounded-full
      bg-gradient-to-r
      from-cyan-500 via-blue-500 to-purple-500
      p-[2px]
    "
            >
              <div className="w-full h-full rounded-full bg-white dark:bg-gray-950" />
            </motion.div>

            {/* IMAGE */}
            <img
              src="/Rohit pic.jpeg"
              alt="Rohit Kumar"
              className="
      relative z-10
      w-20 h-20
      rounded-full
      object-cover
      shadow-lg
    "
            />
          </div>

          {/* Name + Role */}
          <div>
            <h2 className="text-2xl font-bold text-cyan-500 dark:text-cyan-500">
              Rohit Kumar
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Front-End Developer · React.js · JavaScript
            </p>
          </div>
        </div>
        {/* SOCIAL LINKS */}
        <div className="flex gap-6 text-2xl">
          {[
            { icon: <FaGithub />, href: "https://github.com/yourusername" },
            {
              icon: <FaLinkedin />,
              href: "https://linkedin.com/in/yourusername",
            },
            { icon: <FaEnvelope />, href: "mailto:your@email.com" },
          ].map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              target={item.href.includes("mailto") ? "_self" : "_blank"}
              rel="noreferrer"
              whileHover={{ scale: 1.3 }}
              className="text-gray-600 dark:text-gray-400 hover:text-cyan-500 transition-colors"
            >
              {item.icon}
            </motion.a>
          ))}
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-200 dark:border-gray-800 py-4 text-center">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Rohit Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
