import React from 'react';
import SkillChart from '../components/SkillChart';
import { motion } from 'framer-motion';

const Resume = () => {
    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-dark-text mb-12 border-l-4 border-accent pl-4"
                >
                    Career Path
                </motion.h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Experience Column */}
                    <div className="lg:col-span-2 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="text-2xl font-bold text-accent flex items-center gap-2 mb-6">
                                <span className="text-3xl">👨‍💻</span> Experience
                            </h3>

                            {/* TCS Experience */}
                            <div className="relative border-l-2 border-white/10 dark:border-white/5 pl-8 ml-3 space-y-10">
                                <div className="relative">
                                    <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-accent border-4 border-primary shadow-[0_0_10px_var(--color-accent)]"></span>
                                    <div className="bg-secondary/30 p-6 rounded-xl border border-white/10 dark:border-white/5 hover:border-accent/30 transition-colors">
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="text-xl font-bold text-dark-text">Frontend Developer</h4>
                                            <span className="text-xs font-mono bg-secondary/50 text-accent px-2 py-1 rounded border border-accent/20">Nov 2021 - Jun 2025</span>
                                        </div>
                                        <p className="text-dark-muted font-medium">TCS (Tata Consultancy Services)</p>
                                        <ul className="list-disc list-inside mt-3 text-dark-muted space-y-2 text-sm leading-relaxed">
                                            <li>Developed scalable web apps using <strong>React.js</strong> and <strong>Redux Toolkit</strong>.</li>
                                            <li>Optimized performance, reducing load times by <strong>40%</strong>.</li>
                                            <li>Collaborated with cross-functional teams to deliver enterprise solutions.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Education & Certs Column */}
                    <div className="space-y-12">
                        {/* Education */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <h3 className="text-xl font-bold text-dark-text mb-4">🎓 Education</h3>
                            <div className="space-y-6">
                                <div className="bg-secondary/20 p-4 rounded-lg border-l-4 border-accent">
                                    <h4 className="text-lg font-bold text-dark-text">B. Tech in Information Technology</h4>
                                    <span className="text-xs font-mono bg-secondary/50 text-dark-muted px-2 py-1 rounded">2018 - 2021</span>
                                    <div className="h-2"></div>
                                    <p className="text-dark-muted text-sm">Maharaja Surajmal Institute of Technology • New Delhi</p>
                                </div>

                                <div className="bg-secondary/20 p-4 rounded-lg border-l-4 border-purple-500">
                                    <h4 className="text-lg font-bold text-dark-text">Diploma (Computer Science)</h4>
                                    <span className="text-xs font-mono bg-secondary/50 text-dark-muted px-2 py-1 rounded">2013 - 2016</span>
                                    <div className="h-2"></div>
                                    <p className="text-dark-muted text-sm">Ambedkar Institute of Technology</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Skill Chart Integration */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <SkillChart />
                        </motion.div>

                        {/* Certifications */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            <h3 className="text-xl font-bold text-dark-text mb-4">📜 Certifications</h3>
                            <div className="flex flex-wrap gap-3">
                                <div className="bg-secondary/30 px-4 py-2 rounded-full border border-white/10 dark:border-white/5 flex items-center gap-2">
                                    <span className="text-accent">✔</span>
                                    <div className="flex flex-col">
                                        <strong className="block text-dark-text text-sm">MERN STACK</strong>
                                        <span className="text-xs text-dark-muted">GeeksforGeeks</span>
                                    </div>
                                </div>
                                <div className="bg-secondary/30 px-4 py-2 rounded-full border border-white/10 dark:border-white/5 flex items-center gap-2">
                                    <span className="text-accent">✔</span>
                                    <div className="flex flex-col">
                                        <strong className="block text-dark-text text-sm">Web Development</strong>
                                        <span className="text-xs text-dark-muted">Pepcoding</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Resume;
