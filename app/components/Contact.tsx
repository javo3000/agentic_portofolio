"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/app/data";
import { Mail, MapPin, Github, Linkedin } from "lucide-react";

export default function Contact() {
    const { lookingFor, personalInfo } = portfolioData;

    return (
        <section className="py-20 px-4" id="contact">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gradient inline-block">
                        What I&apos;m Looking For
                    </h2>
                    <div className="glass-panel p-8 rounded-2xl">
                        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                            {lookingFor.description}
                        </p>
                        <h3 className="text-xl font-semibold mb-4 text-white">
                            My Ideal Role:
                        </h3>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {lookingFor.idealRole.map((item, index) => (
                                <li key={index} className="flex items-start text-gray-300">
                                    <span className="mr-3 text-secondary text-xl">▹</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white">
                        Get In Touch
                    </h2>
                    <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 mb-12">
                        <a
                            href={`mailto:${personalInfo.email}`}
                            className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors group"
                        >
                            <div className="p-3 rounded-full bg-white/5 group-hover:bg-primary/20 transition-colors">
                                <Mail className="w-6 h-6" />
                            </div>
                            <span className="text-lg">{personalInfo.email}</span>
                        </a>
                        <div className="flex items-center gap-3 text-gray-300">
                            <div className="p-3 rounded-full bg-white/5">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <span className="text-lg">{personalInfo.location}</span>
                        </div>
                    </div>

                    <div className="flex justify-center gap-6">
                        <a
                            href={personalInfo.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-4 rounded-full glass-panel hover:bg-white/10 hover:scale-110 transition-all duration-300"
                            aria-label="GitHub"
                        >
                            <Github className="w-6 h-6 text-gray-300" />
                        </a>
                        <a
                            href={personalInfo.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-4 rounded-full glass-panel hover:bg-white/10 hover:scale-110 transition-all duration-300"
                            aria-label="LinkedIn"
                        >
                            <Linkedin className="w-6 h-6 text-gray-300" />
                        </a>
                    </div>
                </motion.div>
            </div>

            <footer className="mt-20 text-center text-gray-500 text-sm">
                <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
            </footer>
        </section>
    );
}
