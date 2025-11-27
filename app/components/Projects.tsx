"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/app/data";

export default function Projects() {
    const { projects } = portfolioData;

    return (
        <section className="py-20 px-4" id="projects">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-12 text-gradient inline-block"
                >
                    Featured Projects
                </motion.h2>

                <div className="grid grid-cols-1 gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="glass-panel rounded-2xl overflow-hidden p-8 md:p-10 hover:border-primary/30 transition-colors duration-300"
                        >
                            <div className="flex flex-col md:flex-row gap-8">
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold mb-4 text-white">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-300 mb-6 text-lg">
                                        {project.description}
                                    </p>

                                    {project.videos && (
                                        <div className="mb-6">
                                            <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
                                                Video Walkthroughs
                                            </h4>
                                            <div className="grid grid-cols-1 gap-4">
                                                {project.videos.map((video, idx) => (
                                                    <div key={idx} className="bg-white/5 p-4 rounded-lg">
                                                        <p className="text-gray-300 text-sm mb-2 font-medium">{video.title}</p>
                                                        <div className="relative w-full aspect-video rounded-md overflow-hidden">
                                                            <iframe
                                                                src={video.url.replace("/share/", "/embed/")}
                                                                title={video.title}
                                                                className="absolute top-0 left-0 w-full h-full"
                                                                allowFullScreen
                                                            />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {project.demonstrated && (
                                        <div className="mb-6">
                                            <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
                                                What I Demonstrated
                                            </h4>
                                            <ul className="space-y-2">
                                                {project.demonstrated.map((item, idx) => (
                                                    <li key={idx} className="text-gray-400 text-sm flex items-start">
                                                        <span className="mr-2 text-primary">•</span>
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {project.keyCapabilities && (
                                        <div className="mb-6">
                                            <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
                                                Key Capabilities
                                            </h4>
                                            <ul className="space-y-2">
                                                {project.keyCapabilities.map((cap, idx) => (
                                                    <li key={idx} className="text-gray-400 text-sm flex items-start">
                                                        <span className="mr-2 text-primary">•</span>
                                                        {cap}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {project.highlights && (
                                        <div className="mb-6">
                                            <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
                                                Highlights
                                            </h4>
                                            <ul className="space-y-2">
                                                {project.highlights.map((highlight, idx) => (
                                                    <li key={idx} className="text-gray-400 text-sm flex items-start">
                                                        <span className="mr-2 text-primary">•</span>
                                                        {highlight}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {project.features && (
                                        <div className="mb-6">
                                            <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
                                                Features
                                            </h4>
                                            <ul className="space-y-2">
                                                {project.features.map((feature, idx) => (
                                                    <li key={idx} className="text-gray-400 text-sm flex items-start">
                                                        <span className="mr-2 text-primary">•</span>
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {project.keyDetails && (
                                        <div className="mb-6">
                                            <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
                                                Key Details
                                            </h4>
                                            <ul className="space-y-2">
                                                {project.keyDetails.map((detail, idx) => (
                                                    <li key={idx} className="text-gray-400 text-sm flex items-start">
                                                        <span className="mr-2 text-primary">•</span>
                                                        {detail}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {project.technicalNotes && (
                                        <div className="mb-6 bg-white/5 p-4 rounded-lg">
                                            <h4 className="text-sm font-semibold text-accent uppercase tracking-wider mb-2">
                                                Technical Notes
                                            </h4>
                                            <ul className="space-y-1">
                                                {project.technicalNotes.map((note, idx) => (
                                                    <li key={idx} className="text-gray-400 text-xs md:text-sm">
                                                        {note}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {project.outcome && (
                                        <div className="mt-4 pt-4 border-t border-white/10">
                                            <p className="text-gray-300 italic text-sm">
                                                &quot;{project.outcome}&quot;
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
