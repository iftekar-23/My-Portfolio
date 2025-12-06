import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
    const sectionRef = useRef(null);
    const contactItemsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(contactItemsRef.current, {
                x: -50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }
        }
    };

    const formVariants = {
        hidden: { opacity: 0, x: 50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }
        }
    };

    return (
        <section ref={sectionRef} className="bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-200" id="contact">
            <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
                <div className="layout-container flex h-full grow flex-col">
                    <div className="flex-1">
                        <section className="w-full py-16 md:py-24 lg:py-32">
                            <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                                <motion.div
                                    initial={{ opacity: 0, y: -30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8 }}
                                    className="flex flex-col items-center text-center mb-12"
                                >
                                    <h1 className="text-4xl sm:text-5xl font-black tracking-tighter text-gray-900 dark:text-white">Contact Me</h1>
                                    <p className="mt-3 max-w-2xl text-lg text-gray-600 dark:text-gray-400">Feel free to reach out for collaborations or just a friendly chat.</p>
                                </motion.div>
                                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                                    {/* Left Column: Contact Info */}
                                    <motion.div
                                        variants={containerVariants}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                        className="flex flex-col gap-8"
                                    >
                                        <motion.h2 variants={itemVariants} className="text-2xl font-bold text-gray-900 dark:text-white">Get in Touch</motion.h2>
                                        <div className="space-y-4">
                                            <motion.a
                                                ref={el => contactItemsRef.current[0] = el}
                                                whileHover={{ scale: 1.02, x: 5 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="flex items-center gap-4 group" href="mailto:iftekar@gmail.com">
                                                <div className="flex items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-800 shrink-0 size-12 group-hover:bg-primary/20 transition-colors">
                                                    <span className="material-symbols-outlined text-gray-700 dark:text-gray-300 group-hover:text-primary">mail</span>
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-base font-normal text-gray-900 dark:text-white truncate">aiftkar798@gmail.com</p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Email Address</p>
                                                </div>
                                                <div className="shrink-0 text-gray-400 dark:text-gray-500 group-hover:text-primary transition-transform group-hover:translate-x-1">
                                                    <span className="material-symbols-outlined">arrow_forward</span>
                                                </div>
                                            </motion.a>
                                            <motion.a
                                                ref={el => contactItemsRef.current[1] = el}
                                                whileHover={{ scale: 1.02, x: 5 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="flex items-center gap-4 group" href="#">
                                                <div className="flex items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-800 shrink-0 size-12 group-hover:bg-primary/20 transition-colors">
                                                    <span className="material-symbols-outlined text-gray-700 dark:text-gray-300 group-hover:text-primary">call</span>
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-base font-normal text-gray-900 dark:text-white truncate">+880 01831636869</p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Phone Number</p>
                                                </div>
                                                <div className="shrink-0 text-gray-400 dark:text-gray-500 group-hover:text-primary transition-transform group-hover:translate-x-1">
                                                    <span className="material-symbols-outlined">arrow_forward</span>
                                                </div>
                                            </motion.a>
                                            <motion.a
                                                ref={el => contactItemsRef.current[2] = el}
                                                whileHover={{ scale: 1.02, x: 5 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="flex items-center gap-4 group"  href="https://www.linkedin.com/in/md-iftekar-ahmed/">
                                                <div className="flex items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-800 shrink-0 size-12 group-hover:bg-primary/20 transition-colors">
                                                    <svg aria-hidden="true" className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-primary" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12.315 2c-5.22 0-9.42 4.2-9.42 9.42s4.2 9.42 9.42 9.42 9.42-4.2 9.42-9.42S17.535 2 12.315 2zM8.55 16.635v-5.28h-1.83V9.24h1.83v-1.9c0-1.25.532-3.33 3.33-3.33l2.25.015v2.1h-1.5c-.375 0-.9.15-.9.9v2.1h2.4l-.3 2.115h-2.1v5.28h-3.15z" fillRule="evenodd"></path></svg>
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-base font-normal text-gray-900 dark:text-white truncate">LinkedIn</p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Professional Profile</p>
                                                </div>
                                                <div className="shrink-0 text-gray-400 dark:text-gray-500 group-hover:text-primary transition-transform group-hover:translate-x-1">
                                                    <span className="material-symbols-outlined">arrow_forward</span>
                                                </div>
                                            </motion.a>
                                            <motion.a
                                                ref={el => contactItemsRef.current[3] = el}
                                                whileHover={{ scale: 1.02, x: 5 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="flex items-center gap-4 group" href="https://github.com/iftekar-23">
                                                <div className="flex items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-800 shrink-0 size-12 group-hover:bg-primary/20 transition-colors">
                                                    <svg aria-hidden="true" className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-primary" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.165 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.378.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" fillRule="evenodd"></path></svg>
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-base font-normal text-gray-900 dark:text-white truncate">GitHub</p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Code &amp; Projects</p>
                                                </div>
                                                <div className="shrink-0 text-gray-400 dark:text-gray-500 group-hover:text-primary transition-transform group-hover:translate-x-1">
                                                    <span className="material-symbols-outlined">arrow_forward</span>
                                                </div>
                                            </motion.a>
                                        </div>
                                    </motion.div>
                                    {/* Right Column: Contact Form */}
                                    <motion.div
                                        variants={formVariants}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                        className="rounded-lg bg-gray-100 dark:bg-gray-900/50 p-8 md:p-12"
                                    >
                                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send a Message</h2>
                                        <form action="#" className="space-y-6" method="POST">
                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.2 }}
                                            >
                                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" htmlFor="name">Name</label>
                                                <motion.input
                                                    whileFocus={{ scale: 1.01 }}
                                                    className="block w-full rounded-md border-0 bg-white dark:bg-background-dark py-3 px-4 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition" id="name" name="name" placeholder="Your Name" type="text" />
                                            </motion.div>
                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.3 }}
                                            >
                                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" htmlFor="email">Email</label>
                                                <motion.input
                                                    whileFocus={{ scale: 1.01 }}
                                                    className="block w-full rounded-md border-0 bg-white dark:bg-background-dark py-3 px-4 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition" id="email" name="email" placeholder="Your Email" type="email" />
                                            </motion.div>
                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.4 }}
                                            >
                                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" htmlFor="message">Message</label>
                                                <motion.textarea
                                                    whileFocus={{ scale: 1.01 }}
                                                    className="block w-full rounded-md border-0 bg-white dark:bg-background-dark py-3 px-4 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition" id="message" name="message" placeholder="Your Message" rows="4"></motion.textarea>
                                            </motion.div>
                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.5 }}
                                            >
                                                <motion.button
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className="w-full flex justify-center py-3 px-4 rounded-md shadow-sm text-sm font-semibold text-white bg-primary hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors" type="submit">Send Message</motion.button>
                                            </motion.div>
                                        </form>
                                    </motion.div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
