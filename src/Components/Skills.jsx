import React from "react";
import { motion } from "framer-motion";
import { skills } from "../assets/assets"; // make sure path is correct

const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="skills"
      className="py-20 bg-gray-800"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          My <span className="text-purple-800">Skills</span>
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Creative developer blending programming skills with digital marketing
          strategies for impactful results
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-2xl p-6 hover:-translate-y-2 transition duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-4">
                <skill.icon className="text-purple-600 text-2xl" />
                <h3 className="text-xl font-semibold">{skill.title}</h3>
              </div>

              <p className="text-gray-400 mb-4">{skill.description}</p>

              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tech, i) => (
                  <span
                    key={i}
                    className="text-sm bg-gray-700 px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Skills;
