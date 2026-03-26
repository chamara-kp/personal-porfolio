import React from "react";
import { motion } from "framer-motion";
import my from "../assets/my.png";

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
          About <span className=" text-purple-800 ">Me</span>
        </h2>

        <p className=" text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Get to know about my background and passion
        </p>
        {/** image + my jouney */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/**immage */}
          <div className="md:w-1/2 rounded-3xl overflow-hidden">
            <motion.img
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              viewport={{ once: false, amount: 0.2 }}
              className="w-75 h-95 object-cover"
              src={my}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
