import React from 'react';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-secondary to-black overflow-hidden relative">

            {/* Background Glows & Floating Orbs */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] pointer-events-none"
            />
            <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[128px] pointer-events-none"
            />

            <div className="text-center max-w-5xl px-4 z-10 relative">
                <Tilt perspective={1000} glareEnable={true} glareMaxOpacity={0.2} scale={1.02} transitionSpeed={1500}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="bg-white/5 backdrop-blur-2xl border border-white/10 p-12 md:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden group"
                    >
                        {/* Decorative line */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>

                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="text-5xl md:text-7xl font-extrabold text-dark-text mb-6 tracking-tight drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                        >
                            Hi, I'm <span className="bg-gradient-to-r from-accent to-accent-glow bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(168,85,247,0.6)]">Satendra Kumar</span>
                        </motion.h1>

                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="text-xl md:text-2xl text-dark-muted mb-8 font-light max-w-2xl mx-auto leading-relaxed"
                        >
                            Frontend Developer specializing in <span className="text-accent font-semibold">React.js</span> & Scalable Web Apps.
                            <br /><span className="text-base text-dark-muted mt-2 block">Crafting performance-driven user interfaces.</span>
                        </motion.p>

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.7 }}
                            className="flex gap-4 justify-center"
                        >
                            <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="px-10 py-4 bg-accent hover:bg-accent-glow text-white font-bold rounded-xl shadow-neon hover:shadow-neon-glow transition-all transform hover:scale-105 hover:-translate-y-1">
                                View Projects
                            </button>
                            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="px-10 py-4 bg-secondary/50 hover:bg-secondary text-dark-text font-bold rounded-xl border border-white/10 dark:border-white/5 backdrop-blur-sm transition-all transform hover:scale-105 hover:-translate-y-1 hover:border-accent/30">
                                Contact Me
                            </button>
                        </motion.div>
                    </motion.div>
                </Tilt>
            </div>
        </div>
    );
};

export default Home;
