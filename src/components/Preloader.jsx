import { motion } from "framer-motion";

const Preloader = () => {
    return (
        <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }} 
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030014] text-white"
        >
            <div className="overflow-hidden mb-4">
                <motion.h1
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-4xl md:text-6xl font-black tracking-tighter uppercase"
                >
                    Subha Saunth
                </motion.h1>
            </div>

            <div className="w-48 h-[2px] bg-white/10 relative overflow-hidden">
                <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: "0%" }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-400"
                />
            </div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 text-xs tracking-[0.5em] text-gray-500 uppercase"
            >
                Loading Experience
            </motion.p>
        </motion.div>
    );
};

export default Preloader;