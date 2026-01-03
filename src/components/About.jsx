import { motion } from "framer-motion";
import { User, Code2, Rocket } from "lucide-react";
import img5 from "../assets/untitled (1).jpeg"; 

const About = () => {
    return (
        <section id="about" className="relative z-10 py-32 px-6 bg-[#030014]">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    {/* LEFT SIDE: Stylish Photo */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative group"
                    >
                        {/* Background Decorative Glow */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>

                        {/* The Image Container */}
                        <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-sm flex items-center justify-center">

                            
                            <img
                                src={img5}
                                alt="Subha Saunth"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                            />

                            {/* Floating Badge on Photo */}
                            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/60 backdrop-blur-md border border-white/5">
                                <p className="text-white text-sm font-medium">Software Developer</p>
                                <p className="text-purple-400 text-xs mt-1">@ intern at Merit Academy</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT SIDE: Stylish Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col"
                    >
                        <h2 className="text-cyan-400 font-bold tracking-[0.3em] uppercase mb-4 text-sm flex items-center gap-2">
                            <Code2 size={16} /> About Me
                        </h2>

                        <h3 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[1] mb-8">
                            Turning Ideas Into <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">
                                Digital Reality.
                            </span>
                        </h3>

                        <div className="space-y-6 text-gray-400 text-lg font-light leading-relaxed">
                            <p>
                                I'm <span className="text-white font-medium">Subha Saunth</span>, a  full-stack developer who loves building high-end scalable and user-centric
                                web application using  <span className="text-white underline decoration-purple-500 underline-offset-4">MERN stack and AI.</span>
                                
                            </p>

                            <p>
                                I enjoy turning ideas into real-world digital solutions and continuously improving my skills through hands-on projects.<span className="text-cyan-400"></span> <span className="text-purple-400"></span>
                            </p>
                        </div>

                        {/* Quick Highlights */}
                        <div className="mt-10 flex flex-wrap gap-4">
                            <div className="px-5 py-3 rounded-full border border-white/5 bg-white/5 text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                                <Rocket size={14} className="text-purple-500" /> Startup Focused
                            </div>
                            <div className="px-5 py-3 rounded-full border border-white/5 bg-white/5 text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                                <Code2 size={14} className="text-cyan-500" /> AI Enthusiast
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;