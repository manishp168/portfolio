import { Github, Linkedin, Twitter } from 'lucide-react';
import { motion } from 'motion/react'
import React from 'react'

function Sidebar({isOpen, navItems}) {
    const socialLinks = [
    { name: "GitHub", href: "https://github.com", icon: <Github /> },
    { name: "LinkedIn", href: "https://linkedin.com", icon: <Linkedin /> },
    { name: "Twitter", href: "https://twitter.com", icon: <Twitter /> },
  ];
  return isOpen && (
    <div className='md:hidden bg-neutral-900 absolute h-screen  left-0 top-14 w-full'>
        <div className="max-w-xs mx-auto mt-10">
            <div className='mx-4 flex flex-col gap-1'>

           {navItems.map((link, index) => (
               <motion.span
              key={index}
              
              className="hover:text-white transition-colors duration-200 border-b border-neutral-700/70 text-sm py-3"
              >
              <a href={link.href}>{link.name}</a>
            </motion.span>
          ))}
          </div>
          <div className="bg-neutral-800/50 mx-4 rounded-md flex justify-around mt-6">
            {socialLinks.map((link, index) => (
               <motion.span
              key={index}
              
              className="text-neutral-400 hover:text-amber-300 transition-colors duration-200 border-b border-neutral-700/70 text-sm py-3"
              >
              <a href={link.href}>{link.icon}</a>
            </motion.span>
          ))}
          </div>
        </div>
        
    </div>
  )
}

export default Sidebar