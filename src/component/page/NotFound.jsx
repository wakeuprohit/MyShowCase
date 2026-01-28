import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-7xl font-extrabold text-cyan-500">404</h1>

        <h2 className="mt-4 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Page Not Found
        </h2>

        <p className="mt-2 text-gray-500 max-w-md mx-auto">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 px-6 py-3 rounded-md bg-cyan-500 text-white font-medium hover:bg-cyan-600 transition"
        >
          Go Back Home
        </Link>
      </motion.div>
    </section>
  );
}
