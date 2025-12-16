import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="container mx-auto px-4 py-20 max-w-4xl">
            <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-dark-text mb-8 border-l-4 border-accent pl-4"
            >
                About Me
            </motion.h2>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-secondary/40 backdrop-blur-md p-8 rounded-2xl border border-white/5 shadow-xl"
            >
                <p className="text-dark-muted text-lg leading-relaxed mb-6">
                    I am a dedicated <span className="text-accent font-semibold">Frontend Developer</span> with <span className="text-dark-text font-bold">3 years and 7 months</span> of experience building dynamic web applications.
                    My expertise lies in crafting intuitive user interfaces using <span className="text-accent">React.js, Redux, and Tailwind CSS</span>.
                </p>
                <p className="text-dark-muted text-lg leading-relaxed mb-6">
                    I have a proven track record of delivering scalable, reusable components and integrating REST APIs for seamless frontend-backend communication.
                    I'm passionate about performance optimization and creating responsive, data-driven interfaces.
                </p>

                <div className="grid grid-cols-2 gap-4 mt-8">
                    <div className="bg-secondary/30 p-4 rounded-lg text-center hover:bg-secondary/50 transition-colors group">
                        <span className="block text-3xl font-bold text-dark-text mb-1 group-hover:text-accent transition-colors">3.5+</span>
                        <span className="text-sm text-dark-muted uppercase tracking-wider">Years Exp</span>
                    </div>
                    <div className="bg-secondary/30 p-4 rounded-lg text-center hover:bg-secondary/50 transition-colors group">
                        <span className="block text-3xl font-bold text-dark-text mb-1 group-hover:text-accent transition-colors">Multiple</span>
                        <span className="text-sm text-dark-muted uppercase tracking-wider">Enterprise Projects</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default About;
