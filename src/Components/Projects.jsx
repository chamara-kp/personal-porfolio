import React from "react";
import { motion } from "framer-motion";
import Projectcards from "./Projectcards";
import { projects } from "../assets/assets"; // make sure this path is correct

const Projects = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} // slightly reduced for mobile
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }} // ✅ FIX: prevents re-trigger issues on small screens
      id="projects"
      className="py-20 bg-gray-800"
    >
      <div className="max-w-6xl mx-auto px-6">
        {" "}
        {/* ✅ better than container */}
        <h2 className="text-3xl font-bold text-center mb-4">
          My <span className="text-purple-500">Projects</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          A selection of my recent work
        </p>
        {/* ✅ Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Projectcards key={index} project={project} />
          ))}
        </div>
        {/* Button */}
        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-flex items-center px-6 py-3 border-2 border-purple-600 rounded-lg font-medium hover:bg-purple-600 transition duration-300"
          >
            View More Projects
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;
