import { motion } from "motion/react";
import myImage from "../assets/manish.jpg";
import myImagePng from "../assets/test.png";
import TextType from "./TextType";
import { FileText, SquareArrowOutUpRight } from "lucide-react";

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
      className="h-full w-full px-6 py-12 lg:px-20 flex flex-col-reverse md:flex-row items-center justify-center md:justify-between gap-10 pt-20 md:pt-24 relative "
    >
      {/* Mobile BG Image */}
      <div className="hidden absolute h-full w-full top-0 left-0 -z-10 bg-neutral-950">
        <img
          src={myImagePng}
          alt="Manish Choudhary"
          className="w-full h-full object-cover bg-no-repeat bg-contain bg-center md:hidden mask-b-from-90% opacity-30"
        />
      </div>

      {/* Left Content */}
      <motion.div
        variants={container}
        className="md:flex-1 flex flex-col gap-3 md:gap-2 text-center md:text-left"
      >
        <motion.div variants={item}>
          <p className="font-['LTSuperior',_sans-serif] text-base sm:text-lg text-emerald-200 hidden md:block">
            Hi there, I'm
          </p>
          <h1 className="font-['Epicpro',_sans-serif] text-4xl sm:text-3xl md:text-5xl lg:text-5xl xl:text-6xl text-white font-normal leading-tight tracking-wide drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)]">
            <span className="md:hidden text-amber-400 font-['LTSuperior',_sans-serif] font-bold text-3xl">Hii, I'm </span>
            Manish Choudhary
          </h1>
        </motion.div>

        <motion.h2
          variants={item}
          className="text-amber-300 text-3xl sm:text-3xl lg:text-3xl mt-2 font-medium"
        >
          <TextType 
  text={["Software Engineer", "Full Stack Developer"]}
  typingSpeed={75}
  pauseDuration={1500}
  showCursor
  cursorCharacter=""
  deletingSpeed={50}
  variableSpeedEnabled={false}
  variableSpeedMin={60}
  variableSpeedMax={120}
  cursorBlinkDuration={0.5}
/>
        </motion.h2>

        <motion.p
          variants={item}
          className="mt-4 text-neutral-400 md:text-neutral-400 text-[18px] leading-7 max-w-xl lg:mx-0 font-medium font-['',_sans-serif] "
        >
         {/* Full Stack Developer specializing in modern web applications using JavaScript, Node.js, and React. I build scalable, high-performance solutions with AI integration and seamless user experiences. */}
         Full Stack Developer building modern, scalable web applications with JavaScript, Node.js, and React, with a focus on AI integration and seamless user experiences.
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-6"
        >
          {/* bg-gradient-to-t from-neutral-800 to-neutral-950 rounded-md hover:from-neutral-900 hover:to-neutral-700 */}
          <button className="px-6 py-2.5 rounded-md  bg-gray-200 font-medium  hover:bg-gray-200/80 text-black transition-all duration-300 cursor-pointer flex items-center justify-center gap-1">
            <FileText size={16}/>
            View Resume
          </button>
          <button className="px-6 py-2.5 rounded-md  bg--200 font-medium  hover:bg-gray-200/10 text-white transition-all duration-300 cursor-pointer outline outline-gray-600/50 shadow-s flex items-center justify-center gap-1">
          <SquareArrowOutUpRight size={16}/>
            Let's Connect
          </button>
        </motion.div>
      </motion.div>

      {/* Right Image */}
      <motion.div
        variants={item}
        className=" md:flex w-64 h-64 rounded-full sm:w-64 md:h-auto md:w-[300px] lg:w-[380] xl:w-[400px] aspect-square md:rounded-[46%_54%_67%_33%_/_31%_48%_52%_69%] overflow-hidden dark:border-white "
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
