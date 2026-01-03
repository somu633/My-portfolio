import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Merit Academy",
    role: "Software Developer (Startup)",
    duration: "Present",
    location: "Kolkata",
    description: "IIT-JU Alumni Innovation startup. Building next-gen educational tools and high-performance web solutions.",
    isCurrent: true
  },
  {
    company: "IBM SkillsBuild (AICTE Approved)",
    role: "AI and cloud Intern",
    duration: "2025",
    location: "Remote",
    description: "Completed hands-on training in AI fundamentals, data analysis, and modern software practices,ganing exposure to real-world problem solving and industry-standard tools.",
    isCurrent: false
  },
  {
    company: "Shell via Edunate Foundation (AICTE APPROVED)",
    role: "Ai-ML Intern",
    duration: "2025",
    location: "Remote",
    description: "Gained practial experience in data analysis and business problem-solving through simulated real-world projects,focusing on analytical thinking and structured solutions.",
    isCurrent: false
  }
];

const Experience = () => {
  const ref = useRef(null);

  // Scroll animation for the vertical line
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" ref={ref} className="relative z-10 py-32 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-cyan-400 font-bold tracking-[0.4em] uppercase mb-4 text-xs">My Journey</h2>
          <h3 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
            Where I've <span className="text-gray-500 italic">Worked.</span>
          </h3>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Progress Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2">
            <motion.div
              style={{ scaleY }}
              className="absolute top-0 w-full h-full bg-gradient-to-b from-purple-500 via-cyan-400 to-transparent origin-top"
            />
          </div>

          {/* Experience Cards */}
          <div className="space-y-24">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex flex-col md:flex-row items-center justify-between w-full ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
              >
                {/* Dot on Timeline */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-white border-4 border-purple-600 -translate-x-1/2 z-20 shadow-[0_0_15px_rgba(168,85,247,0.5)]" />

                {/* Content Box */}
                <div className="w-full md:w-[45%] ml-12 md:ml-0">
                  <div className={`p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-purple-500/30 transition-all group ${exp.isCurrent ? 'ring-1 ring-purple-500/50' : ''}`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold text-purple-400 uppercase tracking-widest flex items-center gap-2">
                        <Calendar size={12} /> {exp.duration}
                      </span>
                      {exp.isCurrent && (
                        <span className="text-[10px] px-2 py-1 bg-purple-500 text-white font-black rounded-md animate-pulse">
                          LIVE
                        </span>
                      )}
                    </div>

                    <h4 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-1">
                      {exp.company}
                    </h4>
                    <p className="text-gray-300 font-medium mb-4">{exp.role}</p>

                    <p className="text-gray-400 text-sm font-light leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-gray-500 text-xs italic">
                      <MapPin size={12} /> {exp.location}
                    </div>
                  </div>
                </div>

                {/* Empty Space for Desktop Timeline Effect */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;