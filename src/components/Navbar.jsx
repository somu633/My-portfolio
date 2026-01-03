import React from 'react';

const Navbar = () => {
    return (
        <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-[#030014]/50 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo Section */}
                <div className="group cursor-pointer">
                    <a href="#">
                        <span className="text-xl font-bold bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent transition-all duration-300 group-hover:from-cyan-400 group-hover:to-purple-500">
                            SUBHA.DEV
                        </span>
                    </a>
                </div>

                {/* Navigation Links */}
                
                <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
                    <a href="#about" className="hover:text-white transition-colors">About</a>
                    <a href="#skills" className="hover:text-white transition-colors">Skills</a>
                    <a href="#experience" className="hover:text-white transition-colors">Experience</a>
                    <a href="#projects" className="hover:text-white transition-colors">Projects</a>
                    <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                </div>

                {/* CTA Button */}
                <a
                    href="#contact"
                    className="px-5 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-cyan-400 hover:scale-105 transition-all"
                >
                    Hire Me
                </a>
            </div>
        </nav>
    );
};

export default Navbar;