import { motion, AnimatePresence } from "motion/react";
import React, { useState } from "react";
import { Menu, MoonStar, Sun, X } from "lucide-react";
import Sidebar from "./Sidebar";

const Navbar = () => {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => {
    if (theme === "dark") {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    } else {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <motion.nav
      variants={container}
      initial="hidden"
      animate="show"
      className="fixed top-0 w-full z-10 flex items-center justify-between lg:px-20 px-5 py-2  text-white backdrop-blur-sm"
    >
      <motion.div
        variants={item}
        className="text-2xl text-center flex items-center justify-center pt-2 text-white font-['AllGenders',_sans-serif]"
      >
        {"<Manish />"}
      </motion.div>

      <motion.div
        variants={container}
        className="hidden md:flex items-center justify-center"
      >
        <motion.ul className="flex gap-4 text-gray-200" variants={item}>
          {navLinks.map((link, index) => (
            <motion.li
              key={index}
              className="hover:text-amber-500 border-b border-b-transparent hover:border-b hover:border-b-amber-500 transition-colors duration-200 "
            >
              <a href={link.href}>{link.name}</a>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>

      <motion.div className="relative">
        <div className="flex justify-between gap-2 md:relative">
          <motion.button
            onClick={toggleTheme}
            className=" hover:text-amber-500 text-white rounded-full flex items-center gap-2 transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "dark" ? (
                <motion.div
                  key="sun"
                  initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.6, rotate: 180 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  <Sun size={22} />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ opacity: 0, scale: 0.6, rotate: 90 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.6, rotate: -90 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  <MoonStar size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            onClick={toggleSidebar}
            className="md:hidden hover:text-amber-500 text-white rounded-full flex items-center gap-2 transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  <X size={22} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <Menu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.div>

      <Sidebar isOpen={isOpen} navItems={navLinks} />
    </motion.nav>
  );
};

export default Navbar;
