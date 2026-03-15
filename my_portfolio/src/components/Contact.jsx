import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";

const Contact = () => {
  return (
    <motion.section
      id="contact"
      className="py-24 px-6"
      style={{ backgroundColor: "#F0EDE5" }}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      <div className="max-w-4xl mx-auto">

        <motion.h2
          variants={fadeUp}
          className="text-4xl sm:text-5xl font-bold mb-4 text-[#004643]"
        >
          Contact Me
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-gray-700 text-lg max-w-2xl mb-10"
        >
          Have a question, collaboration idea, or just want to connect?
          Send me a message — I’d love to hear from you.
        </motion.p>

        <motion.form
          action="https://formspree.io/f/mkoqnyer"
          method="POST"
          variants={fadeUp}
          className="bg-white rounded-3xl shadow-xl p-10 border border-[#004643]/10"
        >

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="text-sm font-semibold text-[#004643]">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                required
                className="w-full mt-2 p-3 rounded-xl border border-gray-300 focus:border-[#004643] outline-none transition"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-[#004643]">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                required
                className="w-full mt-2 p-3 rounded-xl border border-gray-300 focus:border-[#004643] outline-none transition"
                placeholder="Enter your email"
              />
            </div>

          </div>

          <div className="mt-6">
            <label className="text-sm font-semibold text-[#004643]">
              Message
            </label>

            <textarea
              name="message"
              rows="5"
              required
              className="w-full mt-2 p-3 rounded-xl border border-gray-300 focus:border-[#004643] outline-none transition"
              placeholder="Write your message..."
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 px-10 py-4 font-semibold rounded-full shadow-md border border-[#004643] text-[#004643] hover:bg-[#004643] hover:text-white transition-all"
          >
            Send Message →
          </motion.button>

        </motion.form>

      </div>
    </motion.section>
  );
};

export default Contact;