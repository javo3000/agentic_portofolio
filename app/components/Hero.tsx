"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "@/app/data";

export default function Hero() {
    const { personalInfo } = portfolioData;

    return (
        <section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden px-4">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-4xl w-full text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-xl md:text-2xl font-medium text-gray-400 mb-4 tracking-wide">
                        {personalInfo.title}
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                        <span className="text-gradient">{personalInfo.name}</span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="max-w-2xl mx-auto"
                >
                    <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
                        {personalInfo.introduction.split('\n')[0]}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    className="flex justify-center gap-6"
                >
                    <a
                        href={`mailto:${personalInfo.email}`}
                        className="p-3 rounded-full glass-panel hover:bg-white/10 transition-colors duration-300 group"
                        aria-label="Email"
                    >
                        <Mail className="w-6 h-6 text-gray-300 group-hover:text-primary transition-colors" />
                    </a>
                    <a
                        href={personalInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full glass-panel hover:bg-white/10 transition-colors duration-300 group"
                        aria-label="GitHub"
                    >
                        <Github className="w-6 h-6 text-gray-300 group-hover:text-primary transition-colors" />
                    </a>
                    <a
                        href={personalInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full glass-panel hover:bg-white/10 transition-colors duration-300 group"
                        aria-label="LinkedIn"
                    >
                        <Linkedin className="w-6 h-6 text-gray-300 group-hover:text-primary transition-colors" />
                    </a>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gray-500 to-transparent opacity-50" />
            </motion.div>
        </section>
    );
}
