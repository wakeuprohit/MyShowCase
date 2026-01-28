import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function AnimatedText({
  text = "",
  interval = 2500,
  stagger = 0.08,
  className = "",
}) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setShow((prev) => !prev);
    }, interval);

    return () => clearInterval(timer);
  }, [interval]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
      },
    },
    exit: {
      transition: {
        staggerChildren: stagger,
        staggerDirection: -1,
      },
    },
  };

  const letterVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.3 },
    },
    exit: {
      y: -20,
      opacity: 0,
      transition: { duration: 0.2 },
    },
  };

  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          key="animated-text"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={className}
          style={{ display: "flex", gap: "4px" }}
        >
          {text.split("").map((char, i) => (
            <motion.span key={i} variants={letterVariants}>
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
