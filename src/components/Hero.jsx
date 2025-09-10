import myImage from "../assets/manish.jpg";

export default function Hero() {
  return (
    <section className="h-full w-full px-6 py-12 lg:px-20 flex flex-col md:flex-row items-center justify-center md:justify-between gap-10 pt-20 md:pt-24">
      {/* Left Content */}
      <div className="md:flex-1 flex flex-col gap-2 text-left md:text-left">
       <div>
         <p className="font-['LTSuperior',_sans-serif] text-base sm:text-lg text-emerald-200">
          Hi there, I'm
        </p>
        <h1 className="font-['Epicpro',_sans-serif] text-4xl sm:text-3xl md:text-5xl lg:text-5xl xl:text-6xl text-amber-300 font-normal leading-tight tracking-wide drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)] ">
          Manish Choudhary
        </h1>
       </div>
        <h2 className="text-gray-100 text-xl sm:text-2xl lg:text-3xl mt-2">
          Full Stack Developer
        </h2>
        <p className="mt-4 font-['Manrope'] text-neutral-400 text-[18px] leading-7  max-w-xl mx-auto lg:mx-0">
          I love transforming ideas into seamless digital experiences—combining
          design, logic, and innovation to deliver meaningful solutions.
        </p>

        <div className="flex flex-wrap items-center justify-left md:justify-start gap-4 mt-6">
          <button className="border border-neutral-700 px-6 py-2 bg-gradient-to-t from-neutral-950 to-neutral-800 rounded-md hover:from-neutral-800 hover:to-neutral-700 transition-all duration-300 cursor-pointer">
            Download CV
          </button>
          {/* <button className="border border-neutral-700 px-6 py-2 bg-gradient-to-t from-neutral-950 to-neutral-800 rounded-md hover:from-neutral-800 hover:to-neutral-700 transition-all duration-300">
            Contact
          </button> */}
        </div>
      </div>

      {/* Right Image */}
      {/* <div className="flex-1 flex items-center justify-center"> */}
      <div className="hidden md:flex w-64 sm:w-64 md:w-[300px] lg:w-[380] xl:w-[400px] aspect-square rounded-[46%_54%_67%_33%_/_31%_48%_52%_69%] overflow-hidden dark:border-white ">
        <img
          src={myImage}
          alt="Manish Choudhary"
          className="w-full h-full object-cover"
        />
        {/* </div> */}
      </div>
    </section>
  );
}
