import {
  FaLightbulb,
  FaPaintBrush,
  FaReact,
  FaServer,
  FaMobileAlt,
  FaTools,
  FaNodeJs,
  FaStripe,
  FaVuejs,
  FaFire,
  FaDatabase,
  FaCloud,
  FaRobot,
  FaVideo,
} from "react-icons/fa";

import profileImg from "../assets/profile.avif";
import projectImg1 from "../assets/project1.avif";
import projectImg2 from "../assets/project2.avif";
import projectImg3 from "../assets/project3.avif";
import projectImg4 from "../assets/project4.avif";
import projectImg5 from "../assets/project5.avif";
import projectImg6 from "../assets/project6.avif";

export const assets = {
  profileImg,
};

export const skills = [
  {
    title: "Frontend Development",
    icon: FaReact,
    description:
      "Building modern, responsive, and user-friendly interfaces using latest web technologies.",
    tags: ["React", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Backend Development",
    icon: FaServer,
    description:
      "Developing scalable backend systems, APIs, and handling server-side logic efficiently.",
    tags: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    title: "Database Management",
    icon: FaDatabase,
    description:
      "Designing and managing databases with focus on performance, security, and scalability.",
    tags: ["MongoDB", "MySQL", "Firebase"],
  },
  {
    title: "Digital Marketing",
    icon: FaLightbulb,
    description:
      "Creating strategies to grow brands through social media, content marketing, and SEO.",
    tags: ["SEO", "Social Media Marketing", "Content Creation", "Analytics"],
  },
  {
    title: "Video Editing",
    icon: FaVideo,
    description:
      "Creating engaging video content using professional editing tools for social media and marketing.",
    tags: [
      "Adobe Premiere Pro",
      "After Effects",
      "CapCut",
      "Short-form Content",
    ],
  },
  {
    title: "UI/UX Design",
    icon: FaPaintBrush,
    description:
      "Designing clean and engaging user experiences with modern UI principles and tools.",
    tags: ["Figma", "Canva", "User Experience", "Wireframing"],
  },
  {
    title: "Tools & Technologies",
    icon: FaTools,
    description:
      "Using essential development tools to improve workflow, collaboration, and productivity.",
    tags: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

export const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with shopping cart, user authentication, and payment processing.",
    image: projectImg1,
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    icons: [FaReact, FaNodeJs, FaDatabase, FaStripe],
    demo: "#",
    code: "#",
  },
  {
    title: "Task Management App",
    description:
      "A productivity application with drag-and-drop functionality and real-time updates.",
    image: projectImg2,
    tech: ["Vue.js", "Firebase", "Tailwind CSS", "WebSockets"],
    icons: [FaVuejs, FaFire, FaCloud, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "Fitness Tracker",
    description:
      "A mobile app for tracking workouts, nutrition, and health metrics.",
    image: projectImg3,
    tech: ["React Native", "GraphQL", "MySQL", "Chart.js"],
    icons: [FaReact, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio to showcase projects, skills, and blogs with dark/light mode support.",
    image: projectImg4,
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Markdown"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
  {
    title: "Chat App",
    description:
      "A real-time chat application with group messaging, emojis, and file sharing.",
    image: projectImg5,
    tech: ["Socket.IO", "React", "Node.js", "MongoDB"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "AI Image Generator",
    description:
      "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
    image: projectImg6,
    tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
];

export const workData = [
  {
    role: "Frontend Developer",
    company: "Freelance / Personal Projects",
    duration: "2023 - Present",
    description:
      "Building responsive websites and modern web applications while continuously improving development skills.",
    color: "purple",
  },
  {
    role: "Digital Marketing Creator",
    company: "Self Practice",
    duration: "2021 - Present",
    description:
      "Creating social media content, running campaigns, and learning marketing strategies to grow online presence.",
    color: "pink",
  },
  {
    role: "Student - Computer Science",
    company: "University",
    duration: "2022 - Present",
    description:
      "Learning core computer science concepts, programming, and software development practices.",
    color: "blue",
  },
];
