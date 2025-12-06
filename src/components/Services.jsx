import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
    const sectionRef = useRef(null);
    const serviceCardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            serviceCardsRef.current.forEach((card, index) => {
                if (card) {
                    gsap.from(card, {
                        y: 80,
                        opacity: 0,
                        duration: 0.8,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 85%',
                        },
                        delay: (index % 3) * 0.2
                    });
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const cardVariants = {
        hover: {
            y: -10,
            scale: 1.02,
            transition: {
                duration: 0.3,
                ease: 'easeOut'
            }
        }
    };

    const iconVariants = {
        hover: {
            rotate: [0, -10, 10, -10, 0],
            scale: 1.2,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <section ref={sectionRef} className="bg-background-light dark:bg-background-dark font-display" id="services">
            <div className="layout-container flex flex-col justify-center py-5 sm:px-4 md:px-10 lg:px-20 xl:px-40">
                <div className="layout-content-container flex flex-col max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8">
                    <motion.h2
                        initial={{ opacity: 0, y: -30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-slate-900 dark:text-white text-3xl md:text-4xl font-bold leading-tight tracking-tighter pb-8 pt-5 text-center"
                    >
                        What I Do
                    </motion.h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                        {/* Service Card 1 */}
                        <motion.div
                            ref={el => serviceCardsRef.current[0] = el}
                            variants={cardVariants}
                            whileHover="hover"
                            className="flex flex-col items-start gap-4 rounded-lg bg-white/50 dark:bg-slate-900/50 p-6 border border-slate-200 dark:border-slate-800 transition-all hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-lg cursor-pointer"
                        >
                            <motion.span variants={iconVariants} className="material-symbols-outlined text-primary text-4xl">integration_instructions</motion.span>
                            <h3 className="text-slate-900 dark:text-white text-lg font-bold">Full-Stack Web Development</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-base">Crafting complete, end-to-end web applications from database to user interface with modern, scalable technologies.</p>
                        </motion.div>
                        {/* Service Card 2 */}
                        <motion.div
                            ref={el => serviceCardsRef.current[1] = el}
                            variants={cardVariants}
                            whileHover="hover"
                            className="flex flex-col items-start gap-4 rounded-lg bg-white/50 dark:bg-slate-900/50 p-6 border border-slate-200 dark:border-slate-800 transition-all hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-lg cursor-pointer"
                        >
                            <motion.span variants={iconVariants} className="material-symbols-outlined text-primary text-4xl">api</motion.span>
                            <h3 className="text-slate-900 dark:text-white text-lg font-bold">API Development</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-base">Designing and building robust, secure, and scalable RESTful APIs to power your web and mobile applications.</p>
                        </motion.div>
                        {/* Service Card 3 */}
                        <motion.div
                            ref={el => serviceCardsRef.current[2] = el}
                            variants={cardVariants}
                            whileHover="hover"
                            className="flex flex-col items-start gap-4 rounded-lg bg-white/50 dark:bg-slate-900/50 p-6 border border-slate-200 dark:border-slate-800 transition-all hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-lg cursor-pointer"
                        >
                            <motion.span variants={iconVariants} className="material-symbols-outlined text-primary text-4xl">brush</motion.span>
                            <h3 className="text-slate-900 dark:text-white text-lg font-bold">Frontend UI/UX Implementation</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-base">Transforming designs into responsive, interactive, and pixel-perfect user interfaces with a focus on user experience.</p>
                        </motion.div>
                        {/* Service Card 4 */}
                        <motion.div
                            ref={el => serviceCardsRef.current[3] = el}
                            variants={cardVariants}
                            whileHover="hover"
                            className="flex flex-col items-start gap-4 rounded-lg bg-white/50 dark:bg-slate-900/50 p-6 border border-slate-200 dark:border-slate-800 transition-all hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-lg cursor-pointer"
                        >
                            <motion.span variants={iconVariants} className="material-symbols-outlined text-primary text-4xl">dashboard</motion.span>
                            <h3 className="text-slate-900 dark:text-white text-lg font-bold">Dashboard &amp; Admin Panels</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-base">Creating powerful, data-driven internal tools and dashboards for effective business management and analytics.</p>
                        </motion.div>
                        {/* Service Card 5 */}
                        <motion.div
                            ref={el => serviceCardsRef.current[4] = el}
                            variants={cardVariants}
                            whileHover="hover"
                            className="flex flex-col items-start gap-4 rounded-lg bg-white/50 dark:bg-slate-900/50 p-6 border border-slate-200 dark:border-slate-800 transition-all hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-lg cursor-pointer"
                        >
                            <motion.span variants={iconVariants} className="material-symbols-outlined text-primary text-4xl">bug_report</motion.span>
                            <h3 className="text-slate-900 dark:text-white text-lg font-bold">Bug Fixing &amp; Optimization</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-base">Improving performance, enhancing security, and resolving complex issues in existing codebases for a stable application.</p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
