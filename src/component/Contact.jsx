// Contact.jsx
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MessageSquare, Send, Github, Linkedin, Twitter } from "lucide-react";

// Social links
const socialLinks = [
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
];

export default function Contact() {
  // Track form input values
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Ref for animation trigger
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Fake sending delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setFormData({ name: "", email: "", message: "" });
  };

  // Handle input changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative min-h-screen bg-white py-32 overflow-hidden"
    >
      <p className="text-6xl font-bold text-gray-500 text-center mb-6">05</p>

      {/* Background animation */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full opacity-5"
        initial={{ scale: 0.8, rotate: 0 }}
        animate={isInView ? { scale: 1, rotate: 360 } : { scale: 0.8, rotate: 0 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-black rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-800 rounded-full blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              className="text-5xl md:text-7xl font-bold text-black mb-8 leading-tight"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 1 }}
            >
              Let&apos;s Create
              <br />
              <span className="bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent">
                Together
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-lg text-gray-600 mb-12"
            >
              Have a project in mind? Let’s collaborate and bring your vision to life.
            </motion.p>

            {/* Info boxes */}
            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-black text-white rounded-2xl">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-semibold">Email</p>
                  <p className="text-lg text-black">hello@portfolio.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-4 bg-black text-white rounded-2xl">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-semibold">Response Time</p>
                  <p className="text-lg text-black">Within 24 hours</p>
                </div>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-4 bg-black text-white rounded-2xl hover:bg-gray-800 transition-colors"
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE (FORM) */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 0.8 }}
            className="bg-black text-white p-8 rounded-3xl shadow-2xl"
          >
            {/* Name */}
            <div className="mb-6">
              <label htmlFor="name" className="block text-sm font-semibold mb-2 text-gray-400">
                Your Name
              </label>
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-3 bg-white/10 border-2 border-white/20 rounded-xl focus:border-white outline-none text-white"
                placeholder="John Doe"
              />
            </div>

            {/* Email */}
            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-semibold mb-2 text-gray-400">
                Email Address
              </label>
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-3 bg-white/10 border-2 border-white/20 rounded-xl focus:border-white outline-none text-white"
                placeholder="john@example.com"
              />
            </div>

            {/* Message */}
            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-semibold mb-2 text-gray-400">
                Your Message
              </label>
              <motion.textarea
                whileFocus={{ scale: 1.02 }}
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-6 py-3 bg-white/10 border-2 border-white/20 rounded-xl focus:border-white outline-none text-white resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-6 py-3 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Send size={20} />
                </motion.div>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={20} />
                </>
              )}
            </motion.button>
          </motion.form>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-center mt-20"
        >
          <p className="text-gray-500">© 2025 Portfolio. All rights reserved.</p>
        </motion.div>
      </div>
    </section>
  );
}
