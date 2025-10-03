// Hero.jsx
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  // Scroll to the "about" section when arrow is clicked
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="h-screen flex flex-col items-center justify-center bg-black text-center text-white"
    >
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 50 }} // start hidden and pushed down
        animate={{ opacity: 1, y: 0 }} // fade in and move up
        transition={{ duration: 1 }} // animation takes 1 second
        className="text-5xl font-bold mb-4"
      >
        Creative Developer
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }} // start hidden
        animate={{ opacity: 1 }} // fade in
        transition={{ duration: 1, delay: 0.5 }} // show after title
        className="text-lg text-gray-400 mb-8"
      >
        Building simple animations with Framer Motion
      </motion.p>

      {/* Buttons */}
      <div className="flex gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }} // grow on hover
          whileTap={{ scale: 0.9 }} // shrink on click
          className="px-6 py-3 bg-white text-black font-semibold rounded-full"
          onClick={() =>
            document
              .getElementById("work")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          View Work
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="px-6 py-3 border border-white text-white font-semibold rounded-full bg-black hover:bg-white hover:text-black transition"
          onClick={() =>
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Get in Touch
        </motion.button>
      </div>

      {/* Down Arrow */}
      <motion.div
        animate={{ y: [0, 15, 0] }} // move up and down
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="mt-12 cursor-pointer"
        onClick={scrollToAbout}
      >
        <ChevronDown size={40} />
      </motion.div>
    </section>
  );
}
