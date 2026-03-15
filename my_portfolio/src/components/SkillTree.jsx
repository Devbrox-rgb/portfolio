import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../utils/animations";

const SkillTree = () => {
  return (
    <motion.section
      id="skills"
      className="relative py-28 px-6 overflow-hidden bg-[#F0EDE5]"
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      <div className="absolute inset-0 pointer-events-none opacity-[0.25] bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-size-[40px_40px]" />

      <div className="relative z-10 max-w-6xl mx-auto text-center">

        <motion.p variants={fadeUp} className="text-sm tracking-wide text-[#0C3B2E]/70">
          SKILLS
        </motion.p>

        <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-[#0C3B2E] mt-2">
          My Tech Stack
        </motion.h2>

        <motion.p variants={fadeUp} className="text-[#0C3B2E]/70 mt-3 mb-16 max-w-xl mx-auto">
          A growing collection of technologies I've learned and use to bring ideas to life.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="inline-block px-6 py-2 text-white bg-[#0C3B2E] rounded-full shadow hover:bg-[#6D9773] transition font-semibold mb-20"
        >
          Tech Stack
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-10"
        >

          {[
            {
              title: "Programming Languages",
              items: ["Python", "JavaScript", "Java", "HTML", "CSS" ]
            },
            {
              title: "Frameworks & Libraries",
              items: ["React", "React DOM", "Node.js", "Express.js"]
            },
            {
              title: "Tools & Platforms",
              items: ["Git", "Docker", "AWS (Basics)", "Figma", "VS Code"]
            },
            {
              title: "AI / ML Technologies",
              items: ["Machine Learning", "Scikit-learn", "Pandas", "NumPy"]
            }
          ].map((card, index) => (

            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-[#0C3B2E]/10 hover:border-[#6D9773] hover:shadow-xl transition"
            >

              <h3 className="text-xl font-semibold text-[#0C3B2E] mb-4">
                {card.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {card.items.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-1 rounded-full bg-[#F0EDE5] text-[#0C3B2E] border border-transparent hover:border-[#FFBA00] transition font-medium shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

            </motion.div>

          ))}

        </motion.div>
      </div>
    </motion.section>
  );
};

export default SkillTree;