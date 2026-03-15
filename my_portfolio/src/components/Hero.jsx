import React from "react";
import { motion } from "framer-motion";

const Hero = () => {

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6"
      style={{ backgroundColor: "#F0EDE5" }}
    >

      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-16">

        <div className="max-w-2xl text-center md:text-left">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#0C3B2E]/10 text-sm text-[#0C3B2E] mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#6D9773] animate-pulse" />
            🗣️ Available for internship projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[0.9] tracking-tight mb-6 text-[#0C3B2E]"
          >
            AI/ML <br />
            Learning <br />
            Enthusiast
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="text-lg sm:text-xl text-[#0C3B2E]/80 max-w-xl mb-10"
          >
            Building skills through real projects and experiments.
            Passionate about learning and sharing knowledge in the AI/ML space.
          </motion.p>

          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center md:justify-start"
          >

            <button
              onClick={() => scrollToSection("projects")}
              className="px-8 py-4 bg-white border border-[#0C3B2E]/20 rounded-lg font-semibold text-[#0C3B2E] hover:bg-[#0C3B2E] hover:text-white transition"
            >
              View My Work →
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 bg-white border border-[#0C3B2E]/20 rounded-lg font-semibold text-[#0C3B2E] hover:bg-[#0C3B2E] hover:text-white transition"
            >
              Get In Touch
            </button>

          </motion.div>

        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          whileHover={{ scale: 1.03 }}
          className="w-[320px] sm:w-90"
        >

          <div className="bg-white border border-[#0C3B2E]/10 rounded-2xl shadow-md p-8 flex flex-col items-center text-center">

            <div className="w-32 h-32 rounded-full bg-gray-300 mb-4" />

            <h3 className="text-xl font-semibold text-[#0C3B2E] mb-1">
              SUMIT YADAV
            </h3>

            <p className="text-sm text-[#0C3B2E]/70 mb-4">
              AI/ML Engineer and Learner
            </p>

            <div className="flex gap-4">

              <a
                href="https://github.com/Devbrox-rgb/Devbrox-rgb"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200"
              >
                <img src="/gicon.png" alt="github" className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/dev_brox/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200"
              >
                <img src="/igicon.png" alt="instagram" className="w-4 h-4" />
              </a>

              <a
                href="https://x.com/brox_dev"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200"
              >
                <img src="/xicon.png" alt="x" className="w-4 h-4" />
              </a>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default Hero;