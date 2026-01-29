import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar.jsx";
import Footer from "./component/Footer.jsx";
import Home from "./component/page/Home.jsx";
import NotFound from "./component/page/NotFound.jsx";
import Projects from "./component/Projects.jsx";
// import { useSelector } from "react-redux";
import { useEffect, useContext } from "react";
import { ThemeStore } from "./component/ThemeContext.jsx";
import ScrollToTopButton from "./component/ScrollToTopButton.jsx";

export default function App() {
  // const dark = useSelector((state) => state.theme.dark);
  // console.log("dark:", dark);
  let { theme } = useContext(ThemeStore);
  // useEffect(() => {
  //   const root = document.documentElement;
  //   dark ? root.classList.add("dark") : root.classList.remove("dark");
  // }, [dark]);
  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <>
      <BrowserRouter>
        <div
          className="min-h-[calc(100dvh-80px)]
  w-full
  pt-[80px]
  bg-white dark:bg-gray-950
  text-gray-900 dark:text-gray-100
  overflow-x-hidden"
        >
          <Navbar />
          <main className="flex-1 pt-[88px]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
          </main>
          <Footer />
          <ScrollToTopButton/>
        </div>
      </BrowserRouter>
    </>
  );
}
