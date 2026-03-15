import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Logo from "../assets/image.png";

const Navbar = () => {

  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const navItems = [
    { name: "Home", link: "home" },
    { name: "About", link: "about" },
    { name: "Skills", link: "skills" },
    { name: "Projects", link: "projects" },
    { name: "Contact", link: "contact" }
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView();
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="w-full fixed top-5 left-0 z-50 flex justify-center"
    >

      <nav
        className="
          bg-white/10 backdrop-blur-xl
          border border-white/20
          shadow-lg rounded-full
          flex items-center justify-between
          px-10 py-3
          w-[90%] max-w-4xl
        "
      >

        <img
          src={Logo}
          alt="logo"
          className="w-10 h-10 object-contain rounded-full"
        />

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="hidden md:flex items-center gap-8 font-medium"
        >

          {navItems.map((item) => (

            <li key={item.name} className="relative">

              <button
                onClick={() => scrollToSection(item.link)}
                className={`
                  transition-colors duration-200
                  ${
                    active === item.link
                      ? "text-[#004643]"
                      : "text-black hover:text-[#004643]"
                  }
                `}
              >
                {item.name}
              </button>

              {active === item.link && (
                <span
                  className="
                  absolute left-0 -bottom-1 w-full h-0.5
                  bg-[#004643] rounded
                  "
                />
              )}

            </li>

          ))}

        </motion.ul>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="md:hidden cursor-pointer text-2xl text-black"
        >
          ☰
        </motion.div>

      </nav>
    </motion.header>
  );
};

export default Navbar;