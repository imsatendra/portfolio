import React from 'react';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaRocket } from 'react-icons/fa';

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Tilt
                tiltMaxAngleX={5}
                tiltMaxAngleY={5}
                scale={1.02}
                transitionSpeed={2000}
                className="h-full"
            >
                <div className="group h-full relative bg-secondary/30 backdrop-blur-md border border-white/5 rounded-2xl p-6 overflow-hidden hover:border-accent/30 transition-all duration-300 shadow-xl hover:shadow-accent/5">

                    {/* Floating Background Elements */}
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors duration-500"></div>

                    {/* Content Container */}
                    <div className="relative z-10 flex flex-col h-full">
                        <div className="mb-6 flex items-center justify-between">
                            <div className="p-3 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg group-hover:from-accent/20 group-hover:to-purple-500/20 transition-all duration-300">
                                <FaRocket className="text-xl text-accent-glow" />
                            </div>
                            <div className="flex gap-4">
                                <a href="#" className="text-dark-muted hover:text-dark-text transition-colors"><FaGithub size={20} /></a>
                                <a href="#" className="text-dark-muted hover:text-dark-text transition-colors"><FaExternalLinkAlt size={18} /></a>
                            </div>
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-accent group-hover:to-cyan-200 transition-all duration-300">
                            {project.title}
                        </h3>

                        <p className="text-gray-400 leading-relaxed mb-6 flex-grow text-sm">
                            {project.description}
                        </p>

                        <div className="mt-auto">
                            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-4"></div>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((t, i) => (
                                    <span
                                        key={i}
                                        className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/50 text-accent/80 border border-accent/10 hover:border-accent/30 transition-colors"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Tilt>
        </motion.div>
    );
};

export default ProjectCard;
