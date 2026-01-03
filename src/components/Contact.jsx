import React, { useState } from 'react';
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send, CheckCircle } from "lucide-react";

const Contact = () => {
    const [isSent, setIsSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        const formData = new FormData(event.target);

        //access key
        formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: json
        }).then((res) => res.json());

        if (res.success) {
            console.log("Success", res);
            setIsSent(true);
            setLoading(false);
            event.target.reset();
            setTimeout(() => setIsSent(false), 5000);
        } else {
            console.log("Error", res);
            setLoading(false);
            alert("Kuch galat hua. Please check internet and try again!");
        }
    };

    return (
        <section id="contact" className="relative z-10 py-32 px-6">
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Left Side: Text & Socials */}
                    <div>
                        <h2 className="text-cyan-400 font-bold tracking-[0.3em] uppercase mb-4 text-sm">Contact</h2>
                        <h3 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
                            Let's <span className="text-gray-500">Connect.</span>
                        </h3>
                        <p className="text-gray-400 text-lg mb-10 font-light">
                            I'm currently looking for internship opportunities. My inbox is always open!
                        </p>
                        <div className="flex gap-6">
                            <a href="https://github.com/somu633" target="_blank" rel="noreferrer" className="p-4 bg-white/5 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all">
                                <Github size={24} />
                            </a>
                            <a href="https://linkedin.com/in/subha-saunth-64a903333" target="_blank" rel="noreferrer" className="p-4 bg-white/5 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all">
                                <Linkedin size={24} />
                            </a>
                        </div>
                    </div>

                    {/* Right Side: Web3Forms Contact Form */}
                    <div className="bg-white/5 p-8 md:p-10 rounded-[2.5rem] border border-white/10 backdrop-blur-xl">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                                <input name="name" type="text" required placeholder="Subha" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-purple-500 transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                                <input name="email" type="email" required placeholder="subha@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-purple-500 transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                                <textarea name="message" rows="4" required placeholder="Hi Subha..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"></textarea>
                            </div>

                            <button type="submit" disabled={loading} className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${loading ? "bg-gray-600 cursor-not-allowed" : isSent ? "bg-green-500 text-white" : "bg-white text-black hover:bg-cyan-400"}`}>
                                {loading ? "Sending..." : isSent ? "Message Sent!" : "Send Message"}
                                {!isSent && !loading && <Send size={18} />}
                                {isSent && <CheckCircle size={18} />}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;