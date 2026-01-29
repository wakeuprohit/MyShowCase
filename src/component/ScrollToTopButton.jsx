import { motion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

export default function ScrollToTopButton() {
  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="
        fixed bottom-6 right-6
        z-50
        p-4 rounded-full
        bg-cyan-500 text-white
        shadow-xl
      "
    >
      <FaArrowUp />
    </motion.button>
  );
}
