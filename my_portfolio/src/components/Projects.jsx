import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../utils/animations";

const Projects = () => {
  const projectList = [
    {
      title: "AI Chatbot (React + FastAPI)",
      desc: "An AI-powered chatbot web application that allows users to interact with an intelligent assistant in real time.",
      img: "/chatbot.webp",
      tags: ["React","FastAPI","Python" ,"REST API" ,"Axios", ],
    },
    {
      title: "AI Content Automation Tool",
      desc: "A tool that automatically generates content using AI. It helps users quickly create structured text outputs such as blog ideas, summaries, or social media content through an intuitive interface.",
      img: "/content.jpg",
      tags: ["React","Python","AI APIs","Node.js","Automation"],
    },
    {
      title: "Portfolio Website",
      desc: "Modern animated portfolio built with React, Tailwind, and Framer Motion.",
      img: "/portfolio.png",
      tags: ["React", "Tailwind", "Framer Motion"],
    },
    {
      title: "Machine Learning Models",
      desc: "Demonstrates supervised, unsupervised, and reinforcement learning models for prediction, pattern discovery, and intelligent decision-making.",
      img: "/Machine-Learning.jpg",
      tags: ["Python", "Machine Learning", "Scikit-learn", "Supervised", "Unsupervised", "Reinforcement"],
    },
  ];

  return (
    <motion.section
      id="projects"
      className="py-24 px-6"
      style={{ backgroundColor: "#F0EDE5" }}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          variants={fadeUp}
          className="text-4xl sm:text-5xl font-bold mb-3 text-[#004643]"
        >
          Selected Work
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-gray-600 mb-12"
        >
          A collection of projects that showcase my skills and passion for building.
        </motion.p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-2 gap-10"
        >
          {projectList.map((project, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={{ scale: 1.03, y: -6 }}
              className="bg-white rounded-3xl shadow-md border border-[#004643]/10 overflow-hidden transition-all"
            >
              <div className="w-full h-56 overflow-hidden rounded-t-3xl">
                <img
                  src={project.img}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">

                <h3 className="text-xl font-semibold text-[#004643] mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-700 text-sm mb-4">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  className="
                  px-5 py-3 
                  border border-[#004643] 
                  text-[#004643] 
                  rounded-full 
                  font-semibold 
                  hover:bg-[#004643] 
                  hover:text-white 
                  transition-all
                "
                >
                  View Project →
                </button>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.section>
  );
};

export default Projects;