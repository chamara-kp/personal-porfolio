import React from "react";

const Projectcards = ({ project }) => {
  const { title, description, image, tech } = project;

  return (
    <div className="bg-gray-600 rounded-2xl overflow-hidden hover:-translate-y-3 transition duration-300 cursor-pointer ">
      <img src={image} alt={title} className="w-full h-60 object-cover" />

      <div className="p-1">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-200 mb-3">{description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((item, index) => (
            <span
              key={index}
              className="bg-gray-500 text-sm px-3 py-1 rounded-full"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projectcards;
