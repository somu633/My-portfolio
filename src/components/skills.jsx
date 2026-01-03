import { motion } from "framer-motion";
import {
    SiReact,
    SiNodedotjs,
    SiPython,
    SiMongodb,
    SiTailwindcss,
    SiTensorflow,
    SiFramer,
    SiJavascript,
    SiExpress,
    SiGithub
} from "react-icons/si";

const skills = [
    { name: "React", icon: <SiReact />, color: "text-cyan-400" },
    { name: "Node.js", icon: <SiNodedotjs />, color: "text-green-500" },
    { name: "Python", icon: <SiPython />, color: "text-yellow-500" },
    { name: "MongoDB", icon: <SiMongodb />, color: "text-emerald-500" },
    { name: "Tailwind", icon: <SiTailwindcss />, color: "text-sky-400" },
    { name: "TensorFlow", icon: <SiTensorflow />, color: "text-orange-500" },
    { name: "Framer", icon: <SiFramer />, color: "text-pink-500" },
    { name: "JS", icon: <SiJavascript />, color: "text-yellow-400" },
    { name: "Express", icon: <SiExpress />, color: "text-gray-300" },
    { name: "GitHub", icon: <SiGithub />, color: "text-white" },
];

const Skills = () => {
    return (
        <section id="skills" className="relative z-10 py-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-12 text-center md:text-left">
                <h2 className="text-sm tracking-[0.4em] text-purple-500 font-bold uppercase mb-2">Expertise</h2>
                <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tighter">My Tech Stack</h3>
            </div>

            {/* Infinite Scroll */}
            <div className="flex relative">
                <motion.div
                    className="flex whitespace-nowrap gap-10"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    {[...skills, ...skills].map((skill, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-4 px-8 py-5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md group hover:border-purple-500/50 transition-all cursor-default"
                        >
                            <span className={`text-3xl md:text-4xl ${skill.color} opacity-80 group-hover:opacity-100 transition-opacity`}>
                                {skill.icon}
                            </span>
                            <span className={`text-xl md:text-3xl font-black tracking-tighter uppercase ${skill.color} opacity-60 group-hover:opacity-100 transition-opacity`}>
                                {skill.name}
                            </span>
                        </div>
                    ))}
                </motion.div>

                {/* Shadow Overlays */}
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#030014] to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#030014] to-transparent z-10" />
            </div>
        </section>
    );
};

export default Skills;
