
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Web Development',
    description: 'A modern e-commerce solution with real-time inventory management and AI-powered recommendations.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 2,
    title: 'Design System',
    category: 'UI/UX Design',
    description: 'Comprehensive design system with 200+ components used across multiple products.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    category: 'Data Visualization',
    description: 'Real-time analytics platform processing millions of events with stunning visualizations.',
    image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 4,
    title: 'Mobile App',
    category: 'Mobile Development',
    description: 'Cross-platform mobile application with offline-first architecture and seamless sync.',
    image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

export default function Project() {
  return (
    <section id="projects" className=" w-full min-h-screen bg-black py-16 px-6">
       <div className=" w-fullmax-w-6xl mx-auto text-center">
        {/* Title */}
        <p className="text-6xl font-bold text-gray-500 text-center mb-6">04</p>

        <motion.h2
          className="text-5xl md:text-7xl font-bold text-white mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Selected <br />
          <span className="text-gray-300">Projects</span>
        </motion.h2>

        <motion.p
          className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          A showcase of my recent work spanning web, mobile, and emerging technologies
        </motion.p>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="bg-gray-900 rounded-xl overflow-hidden shadow-lg cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Image with hover zoom */}
              <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
              />

              {/* Info */}
              <div className="p-6 text-left">
                <p className="text-sm text-gray-400 mb-1">{project.category}</p>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>

                {/* Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-full text-sm font-medium"
                  >
                    <ExternalLink size={16} /> Live
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-full text-sm font-medium"
                  >
                    <Github size={16} /> Code
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: projects.length * 0.2 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
