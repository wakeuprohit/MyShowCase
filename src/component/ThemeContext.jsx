// import { createContext, useContext, useEffect, useState } from "react";

// const ThemeContext = createContext();

// export function ThemeProvider({ children }) {
//   // const [dark, setDark] = useState(() => {
//   //   return localStorage.getItem("theme") === "dark";
//   // });
//   const [dark, setDark] = useState(localStorage.getItem("Theme"));

//   useEffect(() => {
//     if (dark) {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("theme", "dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("theme", "light");
//     }
//     console.log(dark);
//   }, [dark]);

//   return (
//     <ThemeContext.Provider value={{ dark, setDark }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// }

// export const useTheme = () => useContext(ThemeContext);

import React from "react";
import { createContext, useState,useEffect } from "react";

export let ThemeStore = createContext(); // store

const ThemeContext = ({ children }) => {
  // let [theme , setTheme ] = useState(localStorage.getItem("Theme"));
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("Theme") || "light";
  });
  useEffect(() => {
    localStorage.setItem("Theme", theme);
  }, [theme]);

  return (
    <ThemeStore.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeStore.Provider>
  );
};

export default ThemeContext;

// <Product obj={obj}></Product> // 1st way of passing props
// <Product>
// <Cart/> // cart is going to be a prop to product page
//</product>
