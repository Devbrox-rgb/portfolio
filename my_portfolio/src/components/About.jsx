import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../utils/animations";

const About = () => {
  return (
    <motion.section
      id="about"
      className="py-24 px-6 bg-[#F0EDE5]"
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto">

        <motion.p
          variants={fadeUp}
          className="text-sm tracking-widest font-semibold text-[#0C3B2E]/70 mb-3"
        >
          ABOUT ME
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="text-4xl sm:text-5xl font-bold text-[#0C3B2E] mb-12"
        >
          A bit about myself
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

          <motion.div
            variants={fadeUp}
            className="bg-white rounded-3xl shadow-lg p-10 border border-[#0C3B2E]/10"
          >
            <p className="text-lg text-[#0C3B2E]/80 leading-relaxed mb-6">
              Hello! I'm <span className="font-semibold text-[#0C3B2E]">Sumit Yadav</span>, an AI/ML developer passionate
              about building real-world projects and learning how intelligent systems work.
            </p>

            <p className="text-lg text-[#0C3B2E]/80 leading-relaxed mb-6">
              My journey in tech started with curiosity about how things function behind the scenes.
              That curiosity still fuels me today as I work on practical machine learning and full-stack AI applications.
            </p>

            <p className="text-lg text-[#0C3B2E]/80 leading-relaxed">
              When I’m not coding, I'm learning something new, experimenting with ML ideas,
              or building projects step by step.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >

            {[
              {
                icon: "⌘",
                title: "Problem Solver",
                desc: "Breaking down complex challenges into clean solutions."
              },
              {
                icon: "⚡",
                title: "Quick Learner",
                desc: "Always exploring new technologies and tools."
              },
              {
                icon: "🛠️",
                title: "Builder",
                desc: "Turning ideas into functional projects."
              }
            ].map((item, index) => (

              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-white rounded-2xl shadow-md p-6 border border-[#0C3B2E]/10 flex gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#6D9773]/20 flex items-center justify-center text-[#0C3B2E]">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-semibold text-[#0C3B2E]">{item.title}</h3>
                  <p className="text-[#0C3B2E]/70 text-sm">{item.desc}</p>
                </div>
              </motion.div>

            ))}

          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

export default About;