import React from "react";
import { easeInOut, motion } from "framer-motion";
import my from "../assets/my.png";
const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="home"
      className="min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]"
    >
      <div className="container mx-auto px-10 flex py-4    flex-col md:flex-row items-center justify-between">
        {/**left side*/}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className=" text-4xl md:text-6xl font-bold mb-4">
            Hi, I'm <span className="text-purple-800">Pethum Chamara</span>
          </h1>
          <h2 className="text-2xl md:text-4xl font-semibold mb-6 ">
            Web Development & Digital Marketing
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Aspiring Full Stack Developer and Digital Marketer, currently
            running a small digital marketing agency. Passionate about building
            modern web applications and helping brands grow through effective
            online strategies.
          </p>

          <div className="flex space-x-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-purple-800 rounded-lg hover:bg-purple-600 trasition hover:scale-110"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-purple-800 rounded-lg font-medium hover:bg-purple-500 hover:scale-110  transition-duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>

      {/**rigt side */}
      <div className="md:w-1/2 flex justify-center">
        <div className="relative w-64 h-64 md:w-80 md:h-80">
          <div className="absolute insert-0 rounded-full bg-gradient-to-r from-purple-800 to-pink-700 animate-pluse-slow opacity-75">
            <motion.img
              animate={{ y: [0, -30, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="relative rounded-full w-64 h-64 md:w-80 md:h-80 object-cover z-10 animate-float"
              src={my}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;
