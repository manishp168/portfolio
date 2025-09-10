import { motion } from "motion/react";
import React, { useState } from "react";
import LinkSvg from "./SVGs/LinkSvg";
import GithubSvg from "./SVGs/GithubSvg";
import LinkedInSvg from "./SVGs/LinkedInSvg";
import TwitterSvg from "./SVGs/TwitterSvg";
import { Menu, MoonStar, Sun } from "lucide-react";
import Sidebar from "./Sidebar";

const Navbar = () => {
  const navLinkControls = {
    hidden: {
      opacity: 0,
      y: -20,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.1,
      },
    },
  };
  const navLinkChildrenControls = {
    hidden: { opacity: 0, y: -20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "linear" },
    },
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];
  const socialLinks = [
    { name: "GitHub", href: "https://github.com", icon: <GithubSvg /> },
    { name: "LinkedIn", href: "https://linkedin.com", icon: <LinkedInSvg /> },
    { name: "Twitter", href: "https://twitter.com", icon: <TwitterSvg /> },
  ];

  const [isOpen, setIsOpen] = useState(false)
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
  }
  return (
    <nav className="fixed top-0 w-full z-10 flex items-center justify-between lg:px-20 px-4 py-2 bg-neutral-900/75 border border-neutral-800 shadow text-white backdrop-blur-sm">
      <div className="text-2xl text-center flex items-center justify-center pt-2 text-white font-['AllGenders',_sans-serif]">
{"<Manish />"}
      </div>

      <div className="hidden md:flex items-center justify-center">
        <motion.ul
          className="flex gap-4 text-gray-300"
          variants={navLinkChildrenControls}
          initial="hidden"
          animate="show"
        >
          {navLinks.map((link, index) => (
            <motion.li
              key={index}
              variants={navLinkChildrenControls}
              className="hover:text-white transition-colors duration-200"
            >
              <a href={link.href}>{link.name}</a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <div className="relative">
        <motion.div
          className="flex justify-between gap-2 md:relative"
          initial="hidden"
          animate="show"
          variants={navLinkControls}
        >
          <motion.button onClick={toggleTheme}
              variants={navLinkChildrenControls}
              className=" hover:bg-neutral-800/90  text-white rounded-full flex items-center gap-2 hover:shadow-[inset_0_3px_3px_-1px_rgba(243,_241,_241,_.25),_inset_0_6px_6px_-1px_rgba(255,_255,_255,_.007)] transition-colors"
              // className="p-2 rounded-full w-10 h-10 text-white font-medium hover:bg-blue-500 cursor-pointer transition-all duration-300"
            >
            {theme === "dark" ? <Sun size={22}/> : <MoonStar size={22}/>}
            
             
            </motion.button>
          <motion.button 
          onClick={toggleSidebar}
              variants={navLinkChildrenControls}
              className="md:hidden hover:bg-neutral-800/90  text-white rounded-full flex items-center gap-2 hover:shadow-[inset_0_3px_3px_-1px_rgba(243,_241,_241,_.25),_inset_0_6px_6px_-1px_rgba(255,_255,_255,_.007)] transition-colors"
              // className="p-2 rounded-full w-10 h-10 text-white font-medium hover:bg-blue-500 cursor-pointer transition-all duration-300"
            >
            <Menu size={22}/>
            </motion.button>
          {/* {socialLinks.map((link, index) => (
            <motion.button
              variants={navLinkChildrenControls}
              key={index}
              className="p-2 bg-neutral-800 border border-neutral-700 rounded-full w-10 h-10 text-white font-medium hover:bg-blue-500 cursor-pointer"
            >
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.icon}
              </a>
            </motion.button>
          ))} */}
        </motion.div>
      </div>
      <Sidebar isOpen={isOpen} navItems={navLinks}/>
    </nav>
  );
};

export default Navbar;
