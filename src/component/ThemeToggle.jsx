// import { useEffect, useState } from "react";

// export default function TheameToggal() {
//   const [dark, setDark] = useState(false);

//   useEffect(() => {
//     console.log(dark)
//     if (dark) {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//   }, [dark]);

//   return (
//     <button onClick={() => setDark(!dark)} className="px-3 py-1 border rounded">
//       {dark ? "Light" : "Dark"}
//     </button>
//   );
// }
import { motion } from "framer-motion";
import { FaSun, FaMoon } from "react-icons/fa";
import { ThemeStore } from "./ThemeContext";
import { useContext } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { toggleTheme } from "../component/Redux/themeSlice";

export default function ThemeToggle() {
  // const { dark, setDark } = useTheme();
  // console.log("helo",dark)
  // const dispatch = useDispatch();
  // const dark = useSelector((state) => state.theme.dark);
  // console.log("theme",dark)
  let darkTheme = "navbar bg-base-300";
  let lightTheme = "navbar bg-slate-300";
  let { theme, setTheme } = useContext(ThemeStore);

  return (
    <button
      // onClick={() => dispatch(toggleTheme())}
      onClick={() => {
                    setTheme(theme == "light" ? "dark" : "light");
                    // localStorage.setItem("Theme", theme) // Not working
                    localStorage.setItem(
                      "Theme",
                      theme == "light" ? "dark" : "light"
                    ); //Working
                  }}
      className="relative w-14 h-8 flex items-center rounded-full 
                 bg-gray-200 dark:bg-gray-700 transition-colors"
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 700, damping: 30 }}
        className="absolute w-6 h-6 bg-white dark:bg-gray-900 rounded-full shadow-md
                   flex items-center justify-center"
        style={{ left: theme==="dark"? "1.75rem" : "0.25rem" }}
      >
        {theme==="dark"? (
          <FaMoon className="text-indigo-400 text-sm" />
        ) : (
          <FaSun className="text-yellow-500 text-sm" />
        )}
      </motion.div>
    </button>
  );
}
