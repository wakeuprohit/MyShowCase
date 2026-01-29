// import { useEffect, useState } from "react";
// import { useLocation, Link } from "react-router-dom";
// import ThemeToggle from "./ThemeToggle";

// const sections = [
//   { id: "home", label: "Home" },
//   { id: "about", label: "About" },
//   { id: "skills", label: "Skills" },
//   { id: "projects", label: "Projects" },
//   { id: "experience", label: "Experience" },
//   { id: "contact", label: "Contact" },
// ];

// export default function Navbar() {
//   const [activeSection, setActiveSection] = useState("home");
//   const location = useLocation();

//   useEffect(() => {
//     if (location.pathname !== "/") return;

//     const handleScroll = () => {
//       sections.forEach((section) => {
//         const element = document.getElementById(section.id);
//         if (element) {
//           const offsetTop = element.offsetTop - 120;
//           if (window.scrollY >= offsetTop) {
//             setActiveSection(section.id);
//           }
//         }
//       });
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [location.pathname]);

//   const handleScrollToSection = (id) => {
//     if (location.pathname !== "/") return;
//     document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
//   };

//   const scrollToTop = () => {
//     if (location.pathname !== "/") {
//       window.location.href = "/";
//       return;
//     }
//     window.scrollTo({ top: 0, behavior: "smooth" });
//     setActiveSection("home");
//   };

//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//         {/* LOGO + NAME */}
//         <div
//           onClick={scrollToTop}
//           className="flex items-center gap-2 cursor-pointer"
//         >
//           <img
//             src="/Rohit pic.jpeg"
//             alt="Rohit Logo"
//             className="w-9 h-9 rounded-full object-cover"
//           />
//           <span className="text-xl font-bold text-cyan-500 tracking-wide">
//             Rohit.dev
//           </span>
//         </div>

//         {/* Navigation Links */}
//         <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
//           {sections.map((section) => (
//             <li
//               key={section.id}
//               onClick={() => handleScrollToSection(section.id)}
//               className={`cursor-pointer transition ${
//                 activeSection === section.id
//                   ? "text-cyan-500"
//                   : "text-gray-600 dark:text-gray-300 hover:text-cyan-500"
//               }`}
//             >
//               {section.label}
//             </li>
//           ))}
//         </ul>

//         {/* Theme Toggle */}
//         <ThemeToggle />
//       </div>
//     </nav>
//   );
// }
// import { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";
// import ThemeToggle from "./ThemeToggle";

// const sections = [
//   { id: "home", label: "Home" },
//   { id: "about", label: "About" },
//   { id: "skills", label: "Skills" },
//   { id: "projects", label: "Projects" },
//   { id: "experience", label: "Experience" },
//   { id: "contact", label: "Contact" },
// ];

// export default function Navbar() {
//   const [activeSection, setActiveSection] = useState("home");
//   const location = useLocation();

//   // Scroll spy logic
//   useEffect(() => {
//     if (location.pathname !== "/") return;

//     const handleScroll = () => {
//       sections.forEach((section) => {
//         const element = document.getElementById(section.id);
//         if (!element) return;

//         const offsetTop = element.offsetTop - 120;
//         if (window.scrollY >= offsetTop) {
//           setActiveSection(section.id);
//         }
//       });
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [location.pathname]);

//   const handleScrollToSection = (id) => {
//     if (location.pathname !== "/") {
//       window.location.href = `/#${id}`;
//       return;
//     }
//     document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
//   };

//   const scrollToTop = () => {
//     if (location.pathname !== "/") {
//       window.location.href = "/";
//       return;
//     }
//     window.scrollTo({ top: 0, behavior: "smooth" });
//     setActiveSection("home");
//   };

//   return (
//     <nav
//       className="fixed top-0 left-0 w-full z-50
//                  bg-white dark:bg-gray-900
//                  text-gray-900 dark:text-white
//                  border-b border-gray-200 dark:border-gray-800
//                  transition-colors duration-300"
//     >
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//         {/* LOGO */}
//         <div
//           onClick={scrollToTop}
//           className="flex items-center gap-2 cursor-pointer"
//         >
//           <img
//             src="/Rohit pic.jpeg"
//             alt="Rohit"
//             className="w-9 h-9 rounded-full object-cover"
//           />
//           <span className="text-xl font-bold text-cyan-500 tracking-wide">
//             Rohit.dev
//           </span>
//         </div>

//         {/* NAV LINKS */}
//         <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
//           {sections.map((section) => (
//             <li
//               key={section.id}
//               onClick={() => handleScrollToSection(section.id)}
//               className={`cursor-pointer transition-colors duration-200 ${
//                 activeSection === section.id
//                   ? "text-cyan-500"
//                   : "text-gray-700 dark:text-gray-300 hover:text-cyan-500"
//               }`}
//             >
//               {section.label}
//             </li>
//           ))}
//         </ul>

//         {/* THEME TOGGLE */}
//         <ThemeToggle />
//       </div>
//     </nav>
//   );
// }
// import { useEffect, useRef, useState } from "react";
// import { useLocation } from "react-router-dom";
// import { FaBars, FaTimes } from "react-icons/fa";
// import { motion, AnimatePresence } from "framer-motion";
// import ThemeToggle from "./ThemeToggle";

// const sections = [
//   { id: "home", label: "Home" },
//   { id: "about", label: "About" },
//   { id: "skills", label: "Skills" },
//   { id: "projects", label: "Projects" },
//   { id: "experience", label: "Experience" },
//   { id: "contact", label: "Contact" },
// ];

// export default function Navbar() {
//   const [activeSection, setActiveSection] = useState("home");
//   const [menuOpen, setMenuOpen] = useState(false);
//   const location = useLocation();
//   const menuRef = useRef(null);

//   // Scroll spy
//   useEffect(() => {
//     if (location.pathname !== "/") return;

//     const handleScroll = () => {
//       sections.forEach((section) => {
//         const element = document.getElementById(section.id);
//         if (!element) return;

//         const offsetTop = element.offsetTop - 120;
//         if (window.scrollY >= offsetTop) {
//           setActiveSection(section.id);
//         }
//       });
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [location.pathname]);

//   // Outside click close
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setMenuOpen(false);
//       }
//     };

//     if (menuOpen) {
//       document.addEventListener("mousedown", handleClickOutside);
//     }

//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [menuOpen]);

//   const handleScrollToSection = (id) => {
//     setMenuOpen(false);

//     if (location.pathname !== "/") {
//       window.location.href = `/#${id}`;
//       return;
//     }

//     document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
//   };

//   const scrollToTop = () => {
//     setMenuOpen(false);

//     if (location.pathname !== "/") {
//       window.location.href = "/";
//       return;
//     }

//     window.scrollTo({ top: 0, behavior: "smooth" });
//     setActiveSection("home");
//   };
//  console.log(sections.id)
//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 ">
//       <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
//         {/* LOGO */}
//         <div
//           onClick={scrollToTop}
//           className="flex items-center gap-3 cursor-pointer"
//         >
//           <img
//             src="/Rohit pic.jpeg"
//             alt="Rohit"
//             className="w-9 h-9 rounded-full object-cover"
//           />
//           <span className="text-xl font-bold text-cyan-500 tracking-wide">
//             Rohit.dev
//           </span>
//         </div>

//         {/* DESKTOP NAV */}
//         <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
//           {sections.map((section) => (
//             <li
//               key={section.id}
//               onClick={() => handleScrollToSection(section.id)}
//               className={`cursor-pointer transition-colors ${
//                 activeSection === section.id
//                   ? "text-cyan-500"
//                   : "text-gray-700 dark:text-gray-300 hover:text-cyan-500"
//               }`}
//             >
//               {section.label}
//             </li>
//           ))}
//         </ul>

//         {/* RIGHT */}
//         <div className="flex items-center gap-4">
//           <ThemeToggle />

//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="md:hidden text-xl text-gray-700 dark:text-gray-300"
//             aria-label="Toggle menu"
//           >
//             {menuOpen ? <FaTimes /> : <FaBars />}
//           </button>
//         </div>
//       </div>

//       {/* MOBILE MENU */}
//       <AnimatePresence>
//         {menuOpen && (
//           <motion.div
//             ref={menuRef}
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.3 }}
//             className="md:hidden overflow-hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 hover:text-cyan-500"
//           >
//             <ul className="flex flex-col py-4">
//               {sections.map((section) => (
//                 <li
//                   key={section.id}
//                   onClick={() => handleScrollToSection(section.id)}
//                   className={`px-6 py-3 cursor-pointer ${
//                     activeSection === section.id
//                       ? "text-cyan-500"
//                       : "text-gray-700 dark:text-gray-300 hover:text-cyan-500"
//                   }`}
//                 >
//                   {section.label}
//                 </li>
//               ))}
//             </ul>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// }
// import { useEffect, useRef, useState } from "react";
// import { useLocation } from "react-router-dom";
// import { FaBars, FaTimes } from "react-icons/fa";
// import {
//   motion,
//   AnimatePresence,
//   useScroll,
//   useTransform,
// } from "framer-motion";
// import ThemeToggle from "./ThemeToggle";

// const sections = [
//   { id: "home", label: "Home" },
//   { id: "about", label: "About" },
//   { id: "skills", label: "Skills" },
//   { id: "projects", label: "Projects" },
//   { id: "experience", label: "Experience" },
//   { id: "contact", label: "Contact" },
// ];

// export default function Navbar() {
//   const [activeSection, setActiveSection] = useState([]);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const location = useLocation();
//   const menuRef = useRef(null);
//   const { scrollY } = useScroll();
//   const y = useTransform(scrollY, [0, 600], [0, -80]);

//   /* ---------------- Scroll Spy ---------------- */
//   useEffect(() => {
//     if (location.pathname !== "/") return;

//     const handleScroll = () => {
//       sections.forEach((section) => {
//         const element = document.getElementById(section.id);
//         if (!element) return;

//         const offsetTop = element.offsetTop - 120;
//         if (window.scrollY >= offsetTop) {
//           setActiveSection(section.id);
//         }
//       });
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [location.pathname]);

//   /* ---------------- Outside Click Close ---------------- */
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setMenuOpen(false);
//       }
//     };

//     if (menuOpen) {
//       document.addEventListener("mousedown", handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [menuOpen]);

//   /* ---------------- Scroll Handler (Desktop + Mobile SAME) ---------------- */
//   // const handleScrollToSection = (id) => {
//   //   console.log("id:", id);
//   //   setMenuOpen(false);

//   //   if (location.pathname !== "/") {
//   //     window.location.href = `/#${id}`;
//   //     return;
//   //   }

//   //   const element = document.getElementById(id);
//   //   console.log(element);
//   //   if (!element) return;
//   //   const yOffset = -90; // fixed navbar height
//   //   const y =
//   //     element.getBoundingClientRect().top + window.pageYOffset + yOffset;

//   //   console.log("Before scroll:", window.scrollY);
//   //   window.scrollTo({ top: y, behavior: "smooth" });
//   //   console.log("After scroll:", window.scrollY);
//   // };
//   const handleScrollToSection = (id) => {
//     console.log("id:", id);

//     setMenuOpen(false);

//     // wait until menu unmounts & body unlocks
//     setTimeout(() => {
//       // SAFETY: re-enable body scroll
//       document.body.style.overflow = "auto";

//       if (location.pathname !== "/") {
//         window.location.href = `/#${id}`;
//         return;
//       }

//       const element = document.getElementById(id);
//       if (!element) return;

//       const yOffset = -90;
//       const y =
//         element.getBoundingClientRect().top + window.pageYOffset + yOffset;

//       window.scrollTo({
//         top: y,
//         behavior: "smooth",
//       });
//     }, 350); // must be >= mobile menu animation duration
//   };

//   const scrollToTop = () => {
//     setMenuOpen(false);

//     if (location.pathname !== "/") {
//       window.location.href = "/";
//       return;
//     }

//     window.scrollTo({ top: 0, behavior: "smooth" });
//     setActiveSection("home");
//   };

//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
    //   <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
    //     {/* LOGO */}
    //     <div
    //       onClick={scrollToTop}
    //       className="flex items-center gap-3 cursor-pointer"
    //     >
    //       {/* <img
    //         src="/Rohit pic.jpeg"
    //         alt="Rohit"
    //         className="w-9 h-9 rounded-full object-cover"
    //       /> */}
    //       <div className="relative flex items-center justify-center">
    //         {/* ROTATING GRADIENT RING */}
    //         <motion.div
    //           animate={{ rotate: 360 }}
    //           transition={{
    //             repeat: Infinity,
    //             duration: 12, // slower for footer
    //             ease: "linear",
    //           }}
    //           className="
    //   absolute
    //   w-10 h-10
    //   rounded-full
    //   bg-gradient-to-r
    //   from-cyan-500 via-blue-500 to-purple-500
    //   p-[2px]
    // "
    //         >
    //           <div className="w-full h-full rounded-full bg-white dark:bg-gray-950" />
    //         </motion.div>

    //         {/* IMAGE */}
    //         <img
    //           src="/Rohit pic.jpeg"
    //           alt="Rohit Kumar"
    //           className="
    //   relative z-10
    //   w-8 h-8
    //   rounded-full
    //   object-cover
    //   shadow-lg
    // "
    //         />
    //       </div>

    //       <span className="text-xl font-bold text-cyan-500 tracking-wide">
    //         Rohit.dev
    //       </span>
    //     </div>

//         {/* DESKTOP MENU */}
//         <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
//           {sections.map((section) => (
//             <li
//               key={section.id}
//               onClick={() => handleScrollToSection(section.id)}
//               className={`cursor-pointer transition-colors ${
//                 activeSection === section.id
//                   ? "text-cyan-500"
//                   : "text-gray-700 dark:text-gray-300 hover:text-cyan-500"
//               }`}
//             >
//               {section.label}
//             </li>
//           ))}
//         </ul>

//         {/* RIGHT SIDE */}
//         <div className="flex items-center gap-4">
//           <ThemeToggle />

//           {/* Mobile Toggle */}
//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="md:hidden text-xl text-gray-700 dark:text-gray-300"
//             aria-label="Toggle menu"
//           >
//             {menuOpen ? <FaTimes /> : <FaBars />}
//           </button>
//         </div>
//       </div>

//       {/* MOBILE MENU */}
//       <AnimatePresence>
//         {menuOpen && (
//           <motion.div
//             ref={menuRef}
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.25 }}
//             className="md:hidden overflow-hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800"
//           >
//             <ul className="flex flex-col py-4">
//               {sections.map((section) => (
//                 <li
//                   key={section.id}
//                   onClick={() => handleScrollToSection(section.id)}
//                   className={`px-6 py-3 cursor-pointer ${
//                     activeSection === section.id
//                       ? "text-cyan-500"
//                       : "text-gray-700 dark:text-gray-300 hover:text-cyan-500"
//                   }`}
//                 >
//                   {section.label}
//                 </li>
//               ))}
//             </ul>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// }
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const NAVBAR_HEIGHT = 80;

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);

  /* ---------------- Scroll Spy ---------------- */
  useEffect(() => {
    if (location.pathname !== "/") return;

    const onScroll = () => {
      sections.forEach((section) => {
        const el = document.getElementById(section.id);
        if (!el) return;

        const top = el.offsetTop - NAVBAR_HEIGHT - 20;
        if (window.scrollY >= top) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  /* ---------------- Outside Click ---------------- */
  useEffect(() => {
    if (!menuOpen) return;

    const close = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  /* ---------------- Scroll Handler ---------------- */
  const scrollToSection = (id) => {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      window.location.href = `/#${id}`;
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;

    const y =
      el.getBoundingClientRect().top + window.pageYOffset - NAVBAR_HEIGHT;

    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const scrollToTop = () => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveSection("home");
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full
  h-[88px]
  z-50
  bg-white/80 dark:bg-gray-900/80
  backdrop-blur
  border-b border-gray-200 dark:border-gray-800"
    >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <div
          onClick={scrollToTop}
          className="flex items-center gap-3 cursor-pointer"
        >
          {/* <img
            src="/Rohit pic.jpeg"
            alt="Rohit"
            className="w-9 h-9 rounded-full object-cover"
          /> */}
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
      w-10 h-10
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
      w-8 h-8
      rounded-full
      object-cover
      shadow-lg
    "
            />
          </div>

          <span className="text-xl font-bold text-cyan-500 tracking-wide">
            Rohit.dev
          </span>
        </div>
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
    {sections.map((s) => (
            <li
              key={s.id}
              onClick={() => scrollToSection(s.id)}
              className={`cursor-pointer ${
                activeSection === s.id
                  ? "text-cyan-500"
                  : "text-gray-700 dark:text-gray-300 hover:text-cyan-500"
              }`}
            >
              {s.label}
            </li>
          ))}
        </ul>

        {/* RIGHT */}
        <div className="flex items-center gap-5">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white dark:bg-gray-900 border-t"
          >
            <ul className="flex flex-col py-4">
              {sections.map((s) => (
                <li
                  key={s.id}
                  onClick={() => scrollToSection(s.id)}
                  className="px-6 py-3 text-gray-700 dark:text-gray-300 hover:text-cyan-500"
                >
                  {s.label}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
