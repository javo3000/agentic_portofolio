"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/app/data";

export default function About() {
    const { personalInfo, skills } = portfolioData;

    const skillCategories = [
        { title: "Languages & Core Tools", items: skills.languagesAndTools },
        { title: "AI / LLM Ecosystem", items: skills.aiEcosystem },
        { title: "Backend, DevOps & Cloud", items: skills.backendAndCloud },
        { title: "Additional Skills", items: skills.additional },
    ];

    return (
        <section className="py-20 px-4 relative" id="about">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gradient inline-block">
                        About Me
                    </h2>
                    <div className="glass-panel p-8 rounded-2xl max-w-3xl">
                        <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-line">
                            {personalInfo.introduction}
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gradient inline-block">
                        Technical Skills
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {skillCategories.map((category, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors duration-300"
                            >
                                <h3 className="text-xl font-semibold mb-4 text-primary">
                                    {category.title}
                                </h3>
                                <ul className="space-y-2">
                                    {category.items.map((item, idx) => (
                                        <li key={idx} className="flex items-start text-gray-300">
                                            <span className="mr-2 text-accent mt-1.5">▹</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
