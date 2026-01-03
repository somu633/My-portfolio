import { motion } from "framer-motion";
import { FileText, ArrowUpRight } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-[#030014]">
            {/* Background Glow */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[140px]" />
            </div>

            {/* Floating Badge */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-purple-400 text-[10px] md:text-xs tracking-[0.3em] uppercase mb-8"
            >
                ✨ Available for Internships
            </motion.div>

            {/* Big Heading */}
            <div className="relative z-10 overflow-hidden">
                <motion.h1
                    initial={{ opacity: 0, y: 150 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 1.2,
                        ease: [0.16, 1, 0.3, 1],
                        delay: 0.4
                    }}
                    className="text-6xl md:text-[11rem] font-black tracking-tighter text-white leading-[0.8] mb-2 uppercase"
                >
                    Creative <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/10">
                        Developer
                    </span>
                </motion.h1>
            </div>

            {/* Tagline */}
            <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                className="mt-10 text-gray-400 max-w-lg text-base md:text-lg font-light tracking-wide px-4"
            >
                Hi, I'm <span className="text-white font-medium underline decoration-purple-500 underline-offset-8">Subha Saunth</span>.
                Full-stack developer specializing in the <span className="text-white">MERN stack</span> with a focus on <span className="text-white">AI-driven solutions</span>.
            </motion.p>

            {/* UPDATED BUTTONS */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.3, duration: 0.8 }}
                className="mt-12 flex flex-col md:flex-row gap-5"
            >
                {/* Explore Work */}
                <a
                    href="#projects"
                    className="px-10 py-4 bg-white text-black rounded-full font-bold hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.15)] active:scale-95 text-center"
                >
                    Explore Work
                </a>

                {/* View Resume Button (Functional) */}
                <a
                    href="/Subha-Saunth-Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-10 py-4 border border-white/10 rounded-full font-bold hover:bg-white/5 transition-all backdrop-blur-sm text-white flex items-center justify-center gap-2 group"
                >
                    <FileText size={18} className="text-purple-400" />
                    View Resume
                    <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
            </motion.div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#030014] to-transparent z-20" />
        </section>
    );
};

export default Hero;