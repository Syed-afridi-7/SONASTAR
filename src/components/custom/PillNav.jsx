import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

const PillNav = () => {
    const [activeSection, setActiveSection] = useState('home');
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const links = [
        { name: 'Home', href: '#home', id: 'home' },
        { name: 'About', href: '#about', id: 'about' },
        { name: 'Story', href: '#sona-story', id: 'sona-story' },
        { name: 'Highlights', href: '#highlights', id: 'highlights' },
        { name: 'Services', href: '#services', id: 'services' },
        { name: 'Incubation', href: '#think-salem', id: 'think-salem' },
        { name: 'Co-Working', href: '#coworking', id: 'coworking' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 200;

            for (const link of links) {
                const element = document.getElementById(link.id);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (
                        scrollPosition >= offsetTop &&
                        scrollPosition < offsetTop + offsetHeight
                    ) {
                        setActiveSection(link.id);
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [links]);

    return (
        <>
            {/* Desktop Vertical Nav - YC Style */}
            <motion.nav
                className="hidden lg:flex fixed left-6 top-8 z-50 flex-col items-center gap-8"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                {/* Logo */}
                <a href="#home" className="flex flex-col items-center gap-2 group">
                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-sm border border-gray-100 overflow-hidden group-hover:shadow-md transition-all duration-300">
                        <img
                            src="https://www.sonaincubations.com/assets/img/sona-incubation-logo.png"
                            alt="logo"
                            className="w-10 h-auto"
                        />
                    </div>
                </a>

                {/* Vertical Links Container */}
                <div className="flex flex-col gap-2 bg-white/90 backdrop-blur-sm p-2 rounded-full border border-gray-200 shadow-sm">
                    {links.map((link) => {
                        const isActive = activeSection === link.id;
                        return (
                            <a
                                key={link.id}
                                href={link.href}
                                className={`relative px-4 py-3 text-sm font-sans font-medium transition-colors duration-300 rounded-full flex items-center justify-center min-w-[120px] ${isActive ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
                                    }`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-gray-100 rounded-full"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <span className={`relative z-10 ${isActive ? 'font-semibold' : ''}`}>{link.name}</span>
                            </a>
                        );
                    })}
                </div>

                {/* Apply CTA */}
                <a
                    href="#apply"
                    className="mt-2 bg-primary text-white text-xs font-bold tracking-wide px-6 py-3 rounded-full hover:bg-black transition-colors shadow-sm hover:shadow-md"
                >
                    APPLY
                </a>
            </motion.nav>

            {/* Mobile Nav Top Bar */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50 flex justify-between items-center bg-white/95 backdrop-blur-md px-6 py-4 border-b border-gray-100">
                <a href="#home" className="font-serif font-bold text-xl text-gray-900 flex items-center gap-3">
                    <img
                        src="https://www.sonaincubations.com/assets/img/sona-incubation-logo.png"
                        alt="logo"
                        className="h-8 w-auto"
                    />
                    <span>Sona Incubations</span>
                </a>
                <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="text-gray-900 p-2">
                    {isMobileOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed top-[73px] left-0 right-0 z-40 bg-white shadow-xl p-6 flex flex-col gap-4 lg:hidden border-b border-gray-100"
                    >
                        {links.map((link) => (
                            <a
                                key={link.id}
                                href={link.href}
                                className={`block px-4 py-3 rounded-lg text-left font-serif text-lg transition-colors border-l-4 ${activeSection === link.id ? 'border-primary bg-gray-50 text-primary' : 'border-transparent text-gray-500 hover:bg-gray-50'
                                    }`}
                                onClick={() => setIsMobileOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a href="#apply" className="block w-full bg-primary text-white text-center py-4 rounded-lg font-bold tracking-wide mt-4">APPLY NOW</a>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default PillNav;
