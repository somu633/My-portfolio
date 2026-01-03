import React from "react";
import { motion } from "framer-motion";
import { Key, ArrowUpRight } from "lucide-react";
import img1 from "../assets/project-1.avif";
import img2 from "../assets/project 2.avif";
import img3 from "../assets/project 3.jpg";
import img4 from "../assets/project 4.jpg";

const projects = [
    {
        title: "Wanderlust",
        category: "Full Stack Development",
        description: "A professional hotel booking platform built with Node.js, Express, and MongoDB.",
        size: "md:col-span-2",
        gradient: "from-purple-600 to-blue-600",
        tags: ["Node.js", "MongoDB", "Express"],
        image: img2,
        link: "https://wanderlust-e80r.onrender.com/listings"
    },
    {
        title: "AI Tree Classifier",
        category: "Machine Learning / CV",
        description: "Advanced deep learning model designed to classify tree species with high accuracy.",
        size: "md:col-span-1",
        gradient: "from-emerald-600 to-teal-600",
        tags: ["Python", "TensorFlow"],
        image: img1,
        link: "https://github.com/somu633/Tree-classifier-code-file"
    },
    {
        title: "Modern Portfolio",
        category: "UI/UX Design",
        description: "High-performance portfolio showcasing advanced React animations and 3D effects.",
        size: "md:col-span-1",
        gradient: "from-pink-600 to-rose-600",
        tags: ["React", "Framer Motion"],
        image: img3,
        link: "https://github.com/somu633/My-portfolio"
    },
    {
        title: "Future Project",
        category: "Coming Soon",
        description: "Working on something revolutionary. Stay tuned for the next big update.",
        size: "md:col-span-2",
        gradient: "from-gray-700 to-gray-900",
        tags: ["Innovation"],
        image: img4,
        link: "#"
    }
];

const ProjectSection = () => {
    return (
        <section id="projects" className="relative z-10 py-32 px-6 max-w-7xl mx-auto">
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16"
            >
                <h2 className="text-sm tracking-[0.4em] text-cyan-400 font-bold uppercase mb-4">Case Studies</h2>
                <h3 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
                    My <span className="text-gray-500 italic">Creations.</span>
                </h3>
            </motion.div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className={`group relative rounded-[3rem] border border-white/10 bg-[#0a0a0a] overflow-hidden min-h-[450px] flex flex-col justify-end transition-all duration-500 hover:border-white/30 ${project.size}`}
                    >
                        {/* --- INVISIBLE CLICKABLE OVERLAY --- */}
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute inset-0 z-30 cursor-pointer"
                        >
                            <span className="sr-only">View {project.title}</span>
                        </a>

                        {/* Background Image Logic */}
                        <div className="absolute inset-0 z-0">
                            {project.image ? (
                                <motion.img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-700"
                                />
                            ) : (
                                <div className={`w-full h-full bg-gradient-to-br ${project.gradient} opacity-20`} />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-[#030014]/60 to-transparent" />
                        </div>

                        {/* Floating Icon */}
                        <motion.div
                            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-8 right-8 z-10 text-white/20 group-hover:text-cyan-400 transition-colors"
                        >
                            <Key size={32} strokeWidth={1.5} />
                        </motion.div>

                        {/* Content Area */}
                        <div className="relative z-20 p-10">
                            <div className="flex gap-2 mb-4">
                                {project.tags.map(tag => (
                                    <span key={tag} className="text-[10px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 backdrop-blur-md">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <span className="text-xs font-bold text-cyan-500 uppercase tracking-widest">{project.category}</span>
                            <h4 className="text-4xl font-bold text-white mt-2 tracking-tighter group-hover:translate-x-3 transition-transform duration-500">
                                {project.title}
                            </h4>
                            <p className="text-gray-400 mt-4 text-sm leading-relaxed max-w-sm">
                                {project.description}
                            </p>

                            {/* Visual Button */}
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="mt-8 w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                            >
                                <ArrowUpRight size={28} />
                            </motion.div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* View All Projects Button */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-20 flex justify-center"
            >
                <a
                    href="https://github.com/somu633"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative px-8 py-4 bg-transparent border border-white/10 rounded-full overflow-hidden transition-all hover:border-purple-500/50"
                >
                    <span className="relative z-10 text-white font-medium flex items-center gap-3 tracking-wide">
                        Explore More on GitHub
                        <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-cyan-400" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
            </motion.div>
        </section>
    );
};

export default ProjectSection;