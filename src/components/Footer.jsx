import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const socialLinks = [
    { name: 'GitHub', href: 'https://github.com', icon: FaGithub },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/satendrakumar02', icon: FaLinkedin },
];

const Footer = () => {
    return (
        <footer className="bg-secondary text-dark-text py-12 border-t border-white/10 dark:border-white/5 text-center">
            <div className="container mx-auto px-4">
                <div className="flex justify-center space-x-8 mb-8">
                    {socialLinks.map((link) => (
                        <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-dark-muted hover:text-accent transition-colors duration-200 transform hover:scale-110">
                            <link.icon size={28} />
                        </a>
                    ))}
                </div>
                <div className="mb-4 text-dark-muted">
                    <p>New Delhi, India</p>
                    <p className="mt-1">satendrakr.7@gmail.com • +91 8802668573</p>
                </div>
                <p className="text-dark-muted text-sm">
                    &copy; {new Date().getFullYear()} Satendra Kumar. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
