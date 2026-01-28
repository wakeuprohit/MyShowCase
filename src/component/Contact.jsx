// import { useRef, useState } from "react";
// import { motion } from "framer-motion";
// import emailjs from "emailjs-com";
// import {
//   FaEnvelope,
//   FaGithub,
//   FaLinkedin,
//   FaPaperPlane,
// } from "react-icons/fa";

// export default function Contact() {
//   const formRef = useRef();
//   const [status, setStatus] = useState("");

//   const sendEmail = (e) => {
//     e.preventDefault();
//     setStatus("Sending...");

//     emailjs
//       .sendForm(
//         "YOUR_SERVICE_ID",
//         "YOUR_TEMPLATE_ID",
//         formRef.current,
//         "YOUR_PUBLIC_KEY"
//       )
//       .then(
//         () => {
//           setStatus("Message sent successfully!");
//           formRef.current.reset();
//         },
//         () => {
//           setStatus("Something went wrong. Please try again.");
//         }
//       );
//   };

//   return (
//     <section className="min-h-screen bg-white dark:bg-gray-900 px-4 py-16" id="contact">
//       <div className="max-w-6xl mx-auto">

//         {/* Heading */}
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-4"
//         >
//           Get In Touch
//         </motion.h2>

//         <p className="text-center text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12">
//           I’m open to front-end developer roles, internships, and freelance
//           opportunities. Feel free to reach out — I usually respond quickly.
//         </p>

//         <div className="grid md:grid-cols-2 gap-12 items-start">

//           {/* LEFT INFO */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.5 }}
//             viewport={{ once: true }}
//             className="space-y-6"
//           >
//             <div className="flex items-center gap-4">
//               <FaEnvelope className="text-2xl text-cyan-500" />
//               <span className="text-gray-700 dark:text-gray-300">
//                 your@email.com
//               </span>
//             </div>

//             <div className="flex items-center gap-4">
//               <FaGithub className="text-2xl text-cyan-500" />
//               <a
//                 href="https://github.com/yourusername"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="text-gray-700 dark:text-gray-300 hover:text-cyan-500"
//               >
//                 github.com/yourusername
//               </a>
//             </div>

//             <div className="flex items-center gap-4">
//               <FaLinkedin className="text-2xl text-cyan-500" />
//               <a
//                 href="https://linkedin.com/in/yourusername"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="text-gray-700 dark:text-gray-300 hover:text-cyan-500"
//               >
//                 linkedin.com/in/yourusername
//               </a>
//             </div>

//             <p className="text-gray-600 dark:text-gray-400 mt-6">
//               Prefer email or LinkedIn? No problem — I’m available on both.
//             </p>
//           </motion.div>

//           {/* RIGHT FORM */}
//           <motion.form
//             ref={formRef}
//             onSubmit={sendEmail}
//             initial={{ opacity: 0, x: 30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.5 }}
//             viewport={{ once: true }}
//             className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg shadow-lg space-y-4"
//           >
//             <input
//               type="text"
//               name="user_name"
//               placeholder="Your Name"
//               required
//               className="w-full p-3 rounded border outline-none dark:bg-gray-700 dark:text-white"
//             />

//             <input
//               type="email"
//               name="user_email"
//               placeholder="Your Email"
//               required
//               className="w-full p-3 rounded border outline-none dark:bg-gray-700 dark:text-white"
//             />

//             <textarea
//               name="message"
//               placeholder="Your Message"
//               rows="5"
//               required
//               className="w-full p-3 rounded border outline-none dark:bg-gray-700 dark:text-white"
//             />

//             <button
//               type="submit"
//               className="w-full flex items-center justify-center gap-2 bg-cyan-500 text-white py-3 rounded hover:bg-cyan-600 transition"
//             >
//               <FaPaperPlane />
//               Send Message
//             </button>

//             {status && (
//               <p className="text-sm text-center text-green-600 mt-2">
//                 {status}
//               </p>
//             )}
//           </motion.form>

//         </div>
//       </div>
//     </section>
//   );
// }
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaWhatsapp,
  FaPhoneAlt,
} from "react-icons/fa";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        formRef.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          setStatus("Message sent successfully!");
          formRef.current.reset();
        },
        () => {
          setStatus("Something went wrong. Please try again.");
        }
      );
  };

  return (
    <section
      className="min-h-screen bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 px-6 py-16"
      id="contact"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-4"
        >
          Get In Touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12"
        >
          I’m open to front-end developer roles, internships, and freelance
          opportunities. Feel free to reach out — I usually respond quickly.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* LEFT INFO */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 h-full"
          >
            <div className="flex flex-col gap-6">
              {/* Email */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4"
              >
                <FaEnvelope className="text-2xl text-cyan-500" />
                <a
                  href="mailto:wakeuprohitsingh@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-700 dark:text-gray-300 hover:text-cyan-500 transition"
                >
                  wakeuprohitsingh@gmail.com
                </a>
              </motion.div>

              {/* Github */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4"
              >
                <FaGithub className="text-2xl text-cyan-500" />
                <a
                  href="https://github.com/wakeuprohit"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-700 dark:text-gray-300 hover:text-cyan-500 transition"
                >
                  GitHub
                </a>
              </motion.div>

              {/* LinkedIn */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4"
              >
                <FaLinkedin className="text-2xl text-cyan-500" />
                <a
                  href="https://linkedin.com/in/wakeuprohitsingh"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-700 dark:text-gray-300 hover:text-cyan-500 transition"
                >
                  Linkedin
                </a>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4"
              >
                <FaWhatsapp className="text-2xl text-cyan-500" />
                <a
                  href="https://wa.me/9934368816"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-700 dark:text-gray-300 hover:text-cyan-500 transition"
                >
                  993436XXXX
                </a>
              </motion.div>
            </div>

            {/* Footer text at bottom */}
            <p className="text-gray-600 dark:text-gray-400 mt-6 text-sm">
              Prefer email or LinkedIn? No problem — I’m available on both.
            </p>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.form
            ref={formRef}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 space-y-4"
          >
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full p-4 rounded-xl border outline-none dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-cyan-400 transition"
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full p-4 rounded-xl border outline-none dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-cyan-400 transition"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
              className="w-full p-4 rounded-xl border outline-none dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-cyan-400 transition"
            />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 rounded-xl font-semibold shadow-lg hover:from-cyan-600 hover:to-blue-600 transition"
            >
              <FaPaperPlane /> Send Message
            </motion.button>

            {status && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className={`text-sm text-center mt-2 ${
                  status.includes("success") ? "text-green-600" : "text-red-500"
                }`}
              >
                {status}
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
