import { Github, Linkedin, Twitter } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import React from "react";

function Sidebar({ isOpen, navItems }) {
  const socialLinks = [
    { name: "GitHub", href: "https://github.com/manishchoudharyy", icon: <Github /> },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/manish-choudhary-3ba00037b/", icon: <Linkedin /> },
    { name: "Twitter", href: "https://x.com/mChoudhary74", icon: <Twitter /> },
  ];

  // Sidebar container animation (top se slide-in)
  const sidebarVariants = {
    hidden: { y: -20, opacity: 0 }, 
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeInOut",
        when: "beforeChildren",
        staggerChildren: 0.08,
      },
    },
    exit: { y: -20, opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } },
  };

  // Child items animation (staggered fade-up)
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: "easeOut" },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={sidebarVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="md:hidden bg-neutral-900 absolute h-screen left-0 top-14 w-full"
        >
          <div className="max-w-md mx-auto mt-10">
            <div className="mx-5 flex flex-col gap-1">
              {navItems.map((link, index) => (
                <motion.span
                  key={index}
                  variants={itemVariants}
                  className="hover:text-amber-500 transition-colors duration-200 border-b border-neutral-700/70 text-sm py-3 cursor-pointer"
                >
                  <a href={link.href}>{link.name}</a>
                </motion.span>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              className="bg-neutral-800/50 mx-5 rounded-md flex justify-around mt-6"
              variants={itemVariants}
            >
              {socialLinks.map((link, index) => (
                <motion.span
                  key={index}
                  variants={itemVariants}
                  className="text-neutral-400 hover:text-amber-500 transition-colors duration-200 py-3"
                >
                  <a href={link.href}>{link.icon}</a>
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Sidebar;
