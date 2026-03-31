import React from "react";
import { motion } from "framer-motion";
import my from "../assets/my.png";
import { FaCode, FaBullhorn } from "react-icons/fa"; // example icons
import { FaLightbulb } from "react-icons/fa";

// sample data (you can edit this)
const aboutInfo = [
  {
    icon: FaCode,
  },
  {
    icon: FaBullhorn,
  },
];

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="about"
      className="py-20 bg-dark-200"
    >
      <div className="container mx-0 px-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-4">
          About <span className="text-purple-800">Me</span>
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Get to know about my background and passion
        </p>

        {/* image + my journey */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* image */}
          <div className="md:w-1/2 rounded-3xl overflow-hidden">
            <motion.img
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              viewport={{ once: false, amount: 0.2 }}
              className="w-75 h-95 object-cover"
              src={my}
              alt="About me"
            />
          </div>

          {/* text content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
            className="md:w-1/2"
          >
            <div className="rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6">My Journey</h3>

              <p className="text-gray-300 mb-6">
                I’m a Computer Science enthusiast with a strong foundation in
                programming and web development. Alongside that, I have 3+ years
                of experience in Digital Marketing, creating content and
                strategies that drive real results. I enjoy combining tech and
                marketing to build impactful, user-focused solutions. I’m
                passionate about continuous learning, adapting to new
                technologies, and delivering creative solutions that help brands
                grow and succeed in the digital world.
              </p>

              {/* cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {aboutInfo.map((data, index) => (
                  <div
                    key={index}
                    className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
                  >
                    <div className="text-purple-700 text-4xl mb-4"></div>
                    <h3 className="text-xl font-semibold mb-3">{}</h3>
                    <p className="text-gray-500">{data.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
