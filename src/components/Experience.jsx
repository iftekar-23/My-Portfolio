import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
    const timelineRef = useRef(null);
    const itemsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate timeline line
            gsap.from('.timeline-line', {
                scaleY: 0,
                transformOrigin: 'top',
                duration: 1.5,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: timelineRef.current,
                    start: 'top 70%',
                }
            });

            // Animate timeline items
            itemsRef.current.forEach((item, index) => {
                if (item) {
                    gsap.from(item, {
                        x: index % 2 === 0 ? -50 : 50,
                        opacity: 0,
                        duration: 0.8,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: item,
                            start: 'top 85%',
                        }
                    });
                }
            });
        }, timelineRef);

        return () => ctx.revert();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const iconVariants = {
        hidden: { scale: 0, rotate: -180 },
        visible: {
            scale: 1,
            rotate: 0,
            transition: {
                type: 'spring',
                stiffness: 200,
                damping: 15
            }
        }
    };

    const tagVariants = {
        hover: {
            scale: 1.1,
            transition: { duration: 0.2 }
        }
    };

    return (
        <section ref={timelineRef} className="bg-background-light dark:bg-background-dark font-display" id="experience">
            <div className="relative flex h-auto w-full flex-col overflow-x-hidden">
                <div className="layout-container flex h-full grow flex-col">
                    <div className="flex flex-1 justify-center py-10 md:py-20 lg:px-10">
                        <div className="layout-content-container flex flex-col max-w-4xl flex-1 px-4 sm:px-6 lg:px-8">
                            <section className="mb-16 md:mb-24">
                                <motion.h2
                                    initial={{ opacity: 0, y: -30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8 }}
                                    className="text-slate-900 dark:text-white text-3xl md:text-4xl font-bold leading-tight tracking-tighter pb-8 pt-5 text-center"
                                >
                                    My Professional Journey
                                </motion.h2>
                                <div className="grid grid-cols-[auto_1fr] gap-x-4 md:gap-x-8">
                                    {/* Timeline Item 1 */}
                                    <div className="flex flex-col items-center gap-1 pt-3">
                                        <motion.span
                                            variants={iconVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                            className="material-symbols-outlined text-primary text-3xl"
                                        >
                                            work
                                        </motion.span>
                                        <div className="w-px bg-slate-300 dark:bg-slate-700 h-full timeline-line"></div>
                                    </div>
                                    <div ref={el => itemsRef.current[0] = el} className="flex flex-1 flex-col pb-12">
                                        <p className="text-slate-900 dark:text-white text-lg font-medium leading-normal">Freelance MERN Stack Developer</p>
                                        <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Self-Employed | 2022 - Present</p>
                                        <p className="text-slate-800 dark:text-slate-300 text-base font-normal leading-normal pb-3 pt-3">Developed and launched 5+ full-stack client websites from scratch, improving user engagement metrics by an average of 25%. Engineered and optimized RESTful APIs, which successfully reduced server response times by 30%.</p>
                                        <motion.div
                                            variants={containerVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                            className="flex gap-2 p-1 flex-wrap"
                                        >
                                            <motion.div variants={tagVariants} whileHover="hover" className="flex h-7 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-3 cursor-pointer">
                                                <p className="text-primary text-xs font-medium leading-normal">React</p>
                                            </motion.div>
                                            <motion.div variants={tagVariants} whileHover="hover" className="flex h-7 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-3 cursor-pointer">
                                                <p className="text-primary text-xs font-medium leading-normal">Node.js</p>
                                            </motion.div>
                                            <motion.div variants={tagVariants} whileHover="hover" className="flex h-7 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-3 cursor-pointer">
                                                <p className="text-primary text-xs font-medium leading-normal">Express.js</p>
                                            </motion.div>
                                            <motion.div variants={tagVariants} whileHover="hover" className="flex h-7 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-3 cursor-pointer">
                                                <p className="text-primary text-xs font-medium leading-normal">MongoDB</p>
                                            </motion.div>
                                            <motion.div variants={tagVariants} whileHover="hover" className="flex h-7 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-3 cursor-pointer">
                                                <p className="text-primary text-xs font-medium leading-normal">JavaScript</p>
                                            </motion.div>
                                        </motion.div>
                                    </div>
                                    {/* Timeline Item 2 */}
                                    <div className="flex flex-col items-center gap-1">
                                        <div className="w-px bg-slate-300 dark:bg-slate-700 h-3 timeline-line"></div>
                                        <motion.span
                                            variants={iconVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.2 }}
                                            className="material-symbols-outlined text-primary text-3xl"
                                        >
                                            code_blocks
                                        </motion.span>
                                        <div className="w-px bg-slate-300 dark:bg-slate-700 h-full timeline-line"></div>
                                    </div>
                                    <div ref={el => itemsRef.current[1] = el} className="flex flex-1 flex-col pb-3">
                                        <p className="text-slate-900 dark:text-white text-lg font-medium leading-normal">Web Development Intern</p>
                                        <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Tech Solutions Inc. | 2021 - 2022</p>
                                        <p className="text-slate-800 dark:text-slate-300 text-base font-normal leading-normal pb-3 pt-3">Assisted senior developers in building and maintaining responsive UI components for a large-scale e-commerce platform. Wrote and maintained comprehensive unit tests for backend API endpoints using Jest, increasing code coverage by 15%.</p>
                                        <motion.div
                                            variants={containerVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                            className="flex gap-2 p-1 flex-wrap"
                                        >
                                            <motion.div variants={tagVariants} whileHover="hover" className="flex h-7 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-3 cursor-pointer">
                                                <p className="text-primary text-xs font-medium leading-normal">HTML5</p>
                                            </motion.div>
                                            <motion.div variants={tagVariants} whileHover="hover" className="flex h-7 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-3 cursor-pointer">
                                                <p className="text-primary text-xs font-medium leading-normal">CSS3</p>
                                            </motion.div>
                                            <motion.div variants={tagVariants} whileHover="hover" className="flex h-7 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-3 cursor-pointer">
                                                <p className="text-primary text-xs font-medium leading-normal">React</p>
                                            </motion.div>
                                            <motion.div variants={tagVariants} whileHover="hover" className="flex h-7 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-3 cursor-pointer">
                                                <p className="text-primary text-xs font-medium leading-normal">Jest</p>
                                            </motion.div>
                                        </motion.div>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
