import { motion } from "motion/react";
import myImage from "../assets/manish.jpg";
import myImagePng from "../assets/test.png";

export default function Hero() {
  // Container + Item Variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        delayChildren: 0.5, // navbar complete hone ke baad start hoga (adjust time as per navbar duration)
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="h-full w-full px-6 py-12 lg:px-20 flex flex-col md:flex-row items-center justify-center md:justify-between gap-10 pt-20 md:pt-24 relative "
    >
      {/* Mobile BG Image */}
      <div className="md:hidden absolute h-full w-full top-0 left-0 -z-10 bg-neutral-950">
        <img
          src={myImagePng}
          alt="Manish Choudhary"
          className="w-full h-full object-cover bg-no-repeat bg-contain bg-center md:hidden mask-b-from-90% opacity-30"
        />
      </div>

      {/* Left Content */}
      <motion.div
        variants={container}
        className="md:flex-1 flex flex-col gap-3 md:gap-2 text-left md:text-left"
      >
        <motion.div variants={item}>
          <p className="font-['LTSuperior',_sans-serif] text-base sm:text-lg text-emerald-200">
            Hi there, I'm
          </p>
          <h1 className="font-['Epicpro',_sans-serif] text-4xl sm:text-3xl md:text-5xl lg:text-5xl xl:text-6xl text-white font-normal leading-tight tracking-wide drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)]">
            Manish Choudhary
          </h1>
        </motion.div>

        <motion.h2
          variants={item}
          className="text-gray-100 text-2xl sm:text-2xl lg:text-3xl mt-2 font-medium"
        >
          Full Stack Developer
        </motion.h2>

        <motion.p
          variants={item}
          className="mt-4 font-['Manrope'] text-neutral-300/80 md:text-neutral-400 text-[18px] leading-7 max-w-xl lg:mx-0"
        >
          I love transforming ideas into seamless digital experiences—combining
          design, logic, and innovation to deliver meaningful solutions.
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-left md:justify-start gap-4 mt-6"
        >
          <button className="border border-neutral-600 px-6 py-3 bg-gradient-to-t from-neutral-800 to-neutral-950 rounded-md hover:from-neutral-800 hover:to-neutral-700 transition-all duration-700 cursor-pointer">
            Download CV
          </button>
        </motion.div>
      </motion.div>

      {/* Right Image */}
      <motion.div
        variants={item}
        className="hidden md:flex w-64 sm:w-64 md:w-[300px] lg:w-[380] xl:w-[400px] aspect-square rounded-[46%_54%_67%_33%_/_31%_48%_52%_69%] overflow-hidden dark:border-white"
      >
        <img
          src={myImage}
          alt="Manish Choudhary"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </motion.section>
  );
}
