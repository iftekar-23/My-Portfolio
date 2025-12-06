import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { NavLink, Link, useLocation } from 'react-router-dom';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const logoRef = useRef(null);
    const navItemsRef = useRef([]);
    const location = useLocation();

    // Close menu when route changes
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(logoRef.current, {
                scale: 0,
                rotation: -180,
                duration: 0.8,
                ease: 'back.out(1.7)'
            });

            if (!isMenuOpen && window.innerWidth >= 768) {
                gsap.from(navItemsRef.current, {
                    y: -20,
                    opacity: 0,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: 'power3.out',
                    delay: 0.3
                });
            }
        });

        return () => ctx.revert();
    }, []); // Run only on mount

    const logoVariants = {
        hover: {
            rotate: 360,
            transition: { duration: 0.6, ease: 'easeInOut' }
        }
    };

    const navItemVariants = {
        hover: {
            scale: 1.1,
            color: '#ffffff',
            transition: { duration: 0.2 }
        }
    };

    const mobileMenuVariants = {
        closed: { opacity: 0, x: "100%", transition: { duration: 0.3, ease: 'easeInOut' } },
        open: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeInOut' } }
    };

    const navLinks = [
        { name: "Home", path: "#hero" },
        { name: "About", path: "#about" },
        { name: "Skills", path: "#skills" },
        { name: "Projects", path: "#projects" },
        { name: "Experience", path: "#experience" },
        { name: "Services", path: "#services" },
        { name: "Contact", path: "#contact" },
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="sticky top-0 z-50 w-full px-4 sm:px-6 lg:px-8 bg-background-dark/80 backdrop-blur-sm"
        >
            <div className="container mx-auto max-w-7xl">
                <div className="flex items-center justify-between h-20 border-b border-white/10">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 text-white group">
                        <motion.div
                            ref={logoRef}
                            variants={logoVariants}
                            whileHover="hover"
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white"
                        >
                            <svg className="lucide lucide-code-xml" fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg">
                                <path d="m18 16 4-4-4-4"></path>
                                <path d="m6 8-4 4 4 4"></path>
                                <path d="m14.5 4-5 16"></path>
                            </svg>
                        </motion.div>
                        <span className="text-xl font-bold tracking-wide group-hover:text-primary transition-colors duration-300">Iftakar<span className="text-primary">.</span>dev</span>
                    </Link>

                    {/* Desktop Utility Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link, index) => (
                            <a
                                key={link.name}
                                href={link.path}
                                ref={el => navItemsRef.current[index] = el}
                                className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium"
                            >
                                <motion.span variants={navItemVariants} whileHover="hover" className="inline-block">
                                    {link.name}
                                </motion.span>
                            </a>
                        ))}
                    </nav>


                    <div className="flex items-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(13, 89, 242, 0.5)' }}
                            whileTap={{ scale: 0.95 }}
                            className="hidden md:flex items-center justify-center gap-2 min-w-[84px] cursor-pointer rounded-full h-11 px-5 bg-primary text-white text-sm font-bold tracking-wide hover:bg-primary/90 transition-colors duration-300"
                        >
                            <span className="truncate">Resume</span>
                            <span className="material-symbols-outlined text-base">download</span>
                        </motion.button>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden flex items-center justify-center p-2 text-white hover:text-primary transition-colors"
                        >
                            <span className="material-symbols-outlined text-3xl">
                                {isMenuOpen ? 'close' : 'menu'}
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={mobileMenuVariants}
                        className="fixed inset-0 top-20 z-40 bg-background-dark/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-start pt-10 gap-8 h-[calc(100vh-80px)]"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className="text-2xl font-medium text-gray-300 hover:text-white transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center justify-center gap-2 rounded-full h-12 px-8 bg-primary text-white text-lg font-bold tracking-wide mt-4"
                        >
                            <span>Download Resume</span>
                            <span className="material-symbols-outlined">download</span>
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Header;
