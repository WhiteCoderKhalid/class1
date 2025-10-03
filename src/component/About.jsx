import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock } from "lucide-react";

// Simple data
const stats = [
  { value: "40+", label: "Projects Completed" },
  { value: "10+", label: "Years of Experience" },
  { value: "20K+", label: "Social Followers" },
];

export default function About() {
  // ref is used to track when the section is visible on screen
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen bg-white py-20 px-6"
    >
      <p className="text-6xl font-bold text-gray-500 text-center mb-6">02</p>

      {/* Title */}
      <motion.h2
        className="text-4xl font-bold text-center mb-8"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
      
        About Me
      </motion.h2>

      {/* Intro */}
      <motion.p
        className="text-center max-w-2xl mx-auto text-gray-700 mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        Hi, I’m Nolan Rosser, a creative director based in London 🇬🇧.  
        I love mixing creativity and technical precision to build websites
        that stand out and grab attention.
      </motion.p>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className="p-6 border rounded-lg shadow"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 * index }}
          >
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="text-gray-600">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Example with Lucide Icon */}
      <div className="mt-12 flex justify-center items-center gap-2 text-gray-700">
        <Clock size={20} />
        <span>Current Timezone: GMT</span>
      </div>

      {/* <motion.div
        animate={{ y: [0, 15, 0] }} // move up and down
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="mt-12 cursor-pointer"
        onClick={scrollToskills}
      >
        <ChevronDown size={40} />
      </motion.div> */}
    </section>
  );
}
