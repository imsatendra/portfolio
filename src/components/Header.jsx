import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useTheme from '../hooks/useTheme';
import { FaBars, FaTimes, FaSun, FaMoon, FaDesktop } from 'react-icons/fa';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const { theme, setTheme } = useTheme();

    const navLinks = [
        { name: 'Home', id: 'home' },
        { name: 'About', id: 'about' },
        { name: 'Resume', id: 'resume' },
        { name: 'Projects', id: 'projects' },
        { name: 'Contact', id: 'contact' },
    ];

    // Scroll to section handler
    const scrollToSection = (id) => {
        setIsOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Update active section on scroll
    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 100; // Offset

            for (const link of navLinks) {
                const element = document.getElementById(link.id);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(link.id);
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const themeOptions = [
        { value: 'light', icon: FaSun },
        { value: 'dark', icon: FaMoon },
        { value: 'system', icon: FaDesktop },
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="fixed top-0 left-0 right-0 z-50 bg-primary/80 backdrop-blur-md border-b border-white/10 dark:border-white/5 border-border-color transition-colors duration-300"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <button onClick={() => scrollToSection('home')} className="text-2xl font-bold bg-gradient-to-r from-accent to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-transform">
                            Satendra
                        </button>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <div className="flex space-x-6">
                            {navLinks.map((link) => (
                                <button
                                    key={link.name}
                                    onClick={() => scrollToSection(link.id)}
                                    className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${activeSection === link.id ? 'text-accent' : 'text-dark-muted hover:text-dark-text'
                                        }`}
                                >
                                    {link.name}
                                    {activeSection === link.id && (
                                        <motion.div
                                            layoutId="underline"
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent shadow-[0_0_10px_rgba(56,189,248,0.8)]"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Theme Toggle Desktop */}
                        <div className="flex items-center bg-secondary/50 rounded-full p-1 border border-border-color">
                            {themeOptions.map((opt) => (
                                <button
                                    key={opt.value}
                                    onClick={() => setTheme(opt.value)}
                                    className={`p-2 rounded-full transition-all duration-300 ${theme === opt.value ? 'bg-accent text-white shadow-lg' : 'text-dark-muted hover:text-dark-text'}`}
                                    title={`Switch to ${opt.value} theme`}
                                >
                                    <opt.icon size={14} />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="md:hidden flex items-center gap-4">
                        {/* Theme Toggle Mobile */}
                        <button
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className="text-dark-text p-2 bg-secondary/30 rounded-full"
                        >
                            {theme === 'dark' ? <FaMoon /> : <FaSun />}
                        </button>

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-dark-text hover:text-accent focus:outline-none"
                        >
                            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-secondary border-t border-border-color overflow-hidden"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {navLinks.map((link) => (
                                <button
                                    key={link.name}
                                    onClick={() => scrollToSection(link.id)}
                                    className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${activeSection === link.id ? 'text-accent bg-white/10' : 'text-dark-muted hover:text-dark-text hover:bg-white/5'
                                        }`}
                                >
                                    {link.name}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Header;
