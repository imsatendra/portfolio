import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: 'Wealth Management System',
            description: 'A comprehensive dashboard for managing investments. Features investment calculators, real-time stock data via REST APIs, filterable fund tables, and interactive Chart.js visualizations. Optimized with React hooks for high performance.',
            tech: ['React.js', 'Redux Toolkit', 'Axios', 'Tailwind CSS', 'Chart.js']
        },
        {
            id: 2,
            title: 'Healthcare Analytics (GSK)',
            description: 'User-friendly analytics platform for GlaxoSmithKline. Built with modern React and reusable components to ensure consistency. Features seamless routing, responsiveness, and dynamic data integration.',
            tech: ['React.js', 'REST APIs', 'React Router', 'ES6+', 'Responsive Design']
        },
        // Placeholder for future project
        {
            id: 3,
            title: 'Portfolio V2',
            description: 'This current portfolio website! Designed with a premium dark aesthetic, featuring 3D tilt effects, glassmorphism, and smooth Framer Motion animations.',
            tech: ['React', 'Framer Motion', 'Parallax Tilt', 'Vite']
        }
    ];

    return (
        <div className="container mx-auto px-4 py-32 relative z-10">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-5xl font-bold text-dark-text mb-4">
                    Featured Projects
                </h2>
                <p className="text-dark-muted max-w-2xl mx-auto text-lg">
                    Check out some of my recent work in Wealth Management and Analytics.
                </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </div>
    );
};

export default Projects;
