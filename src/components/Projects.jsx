import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
    const sectionRef = useRef(null);
    const projectCardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            projectCardsRef.current.forEach((card, index) => {
                if (card) {
                    gsap.from(card, {
                        y: 100,
                        opacity: 0,
                        duration: 0.8,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 85%',
                        },
                        delay: (index % 3) * 0.15
                    });
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const cardVariants = {
        hover: {
            y: -10,
            transition: {
                duration: 0.3,
                ease: 'easeOut'
            }
        }
    };

    const imageVariants = {
        hover: {
            scale: 1.1,
            transition: { duration: 0.4 }
        }
    };

    const buttonVariants = {
        hover: {
            scale: 1.05,
            transition: { duration: 0.2 }
        },
        tap: { scale: 0.95 }
    };

    const projects = [
        {
            title: "E-commerce Platform",
            description: "A full-featured online store with product listings, a shopping cart, and a secure checkout process.",
            techStack: ["React", "Node.js", "Express", "MongoDB"],
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1UJ_muzeqn9MbfwyZoU521C1ZrLyAZZloPOP8PjR9qJnkC04WNZSrpSVhx34FiDOriCHMu_RbIycy8WLeOZSbyNj9AMgguT-Fu_EKk4WmmAuPRqw_D4FsbdQ3fiW_8j-10UsUphCmHxAN1TZby_FpKzTrbx43EsPwjg50O8f4OYlfGnDXyZxclxnu_Qs42tVLFPkY2Cv-YSXOYf3tmBceAIi_jo0Cslbekwy0DXCgCdclKc4Mg56zArz45D3fPPKCQZfMUTl6pQ",
            link: "https://ubm-system.netlify.app/"
        },
        {
            title: "Social Media Dashboard",
            description: "Analytics dashboard displaying key metrics and engagement rates for social media accounts.",
            techStack: ["React", "Chart.js", "Express"],
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfJzZbKdRuh7XjjSsyjTir9yPcLKfWwusgOkHJlbS1EJAhWfMxClb-rEovvUUhztt2RRA3N7cQ4Ip1C8JA-OQKk7qsYHkDvs-btTAnySoVlSLc1wtMf9lGSf3WdpI_BNORbranM_PV3EDP4rsTfYdqE31iy0XIuRsZh-N3hYSx5yirSGJFvFVIfVBUPl5PIWsKt6G4M3VwArjE1q8EsPjaMX1msP5Qs0TE8Ff2pSTmmTe-itoDJdHw1OSGYrU0CtbrABserqcbVg"
        },
        {
            title: "Task Management App",
            description: "A collaborative tool to organize tasks, set deadlines, and track project progress with a Kanban board.",
            techStack: ["React", "Redux", "PostgreSQL"],
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC99T-rngn1JwHp3sQ9UZIdVXzxlSxYG2hzMvFb5GbNXyCWYevkMf_qH8ZZFMqW9jJ7B5Rb-P1xdRz2u8l49c7ErMctRE2mSRpSjc3f48JLoOCNL-emhSbwTzc7K1htrCtqShAwYdcQMVi3yeYK2Vk1Ci9PrBz81TM_CXT976Bu4s4_qPebRU63gM_rb6_RrIp0vMsy3PMsdrcAxQIAfjxAe52ARpXU7ixQtaHKmvB81lsCnDVSMvY8sHADpudEVyzSD0Th1ffdRw"
        },
        {
            title: "Weather Forecast PWA",
            description: "A progressive web app that provides real-time weather updates and forecasts based on user location.",
            techStack: ["Vue.js", "PWA", "API"],
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnA-en4ouxd23Tfl6cX1KgQSs827Nq2sMXhDmrzSeLSd3aRHaP-fo6CDqUDJeZK5mNsuTGqMfjbXqwF-7Ze7BBrcscke6ZjvaB3fLB73e0MFyHFwjUo9WaAUgmx_U8DQIXJhN47ak1sqC2-kh4NLexA09gQjK_4jfDcKr2_5iT5Z5PTmTgdxkWwUK0rTx-vWPvX98xQe-CWxylJXONeIWk9CI6H6JeWq46EzfzL4n4_-6EG_8jb25qssXz1vPjlfXKxNUrzYAe5Q"
        },
        {
            title: "Real-time Chat App",
            description: "A messaging application built with WebSockets for instant, real-time communication.",
            techStack: ["React", "Socket.IO", "Node.js"],
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFZOEjCgpYRAkeAgNzgeJUuJSoaoIihWXn7ac9DYpeFxE65uchO6D4w0cfC-dLy_Lt4i6Ky6OTui7gdnY65OJ-s_DqNRkcVNOTLEzZprftGH4wDCHp9g46S95Kjr6amVjn8mH5RVSNEqPHhF4MvFmhey40TB_nJf8iejlMJ1zHmRwnn4PVgyQAD3c1hrEGCS7r_tYY1WMSQHuHihDYZIfdrX2fd-sz93ws3MWcEla0ItY_jyJeW16H4vKzT3ZNYqYtNZKH56Md6g"
        },
        {
            title: "Personal Blog Engine",
            description: "A lightweight, custom-built CMS for publishing articles with a clean, minimalist reading interface.",
            techStack: ["Next.js", "Markdown", "Tailwind"],
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDm9onM2HFI076Sywko8rhdrlwsXisOcj_Xwsss2cfwXdUMehIELBZCPa5qGN3bCGY5hlmeXKEsid7AIcRUynoE-eRAKPPeMpM6Z_5hbkILcmUIsykyVkX57HZ8z6e0Z0CeUzIrDUo0FsGkUQV8dTtIri0RQxRCoG-FgrfGu-4AVM_x9aXzR4c35KoXlLxIAp7wfolZDiUT5tOLR5zqOBYfBr38RrbfULntS611pcq_B8YXNb_SyDJMqLKu-rTcA3a4qkKKZHUq5w"
        }
    ];

    return (
        <section ref={sectionRef} className="bg-background-light dark:bg-background-dark font-display" id="projects">
            <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
                <div className="layout-container flex h-full grow flex-col">
                    <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-10 sm:py-20">
                        <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
                            <motion.h2
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 text-gray-900 dark:text-white"
                            >
                                My Projects
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="px-4 text-gray-600 dark:text-gray-400 mb-8 max-w-2xl"
                            >
                                Here are some of the projects I've worked on. Each card provides a glimpse into the technologies I use and problems I solve.
                            </motion.p>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
                                {projects.map((project, index) => (
                                    <motion.div
                                        key={index}
                                        ref={el => projectCardsRef.current[index] = el}
                                        variants={cardVariants}
                                        whileHover="hover"
                                        className="flex flex-col gap-4 p-6 bg-white/50 dark:bg-background-dark/50 border border-gray-200 dark:border-gray-800 rounded-lg group transition-all duration-300 hover:shadow-2xl hover:border-primary/50"
                                    >
                                        <motion.div
                                            variants={imageVariants}
                                            className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded overflow-hidden"
                                            data-alt={`Screenshot of ${project.title}`}
                                            style={{ backgroundImage: `url("${project.image}")` }}
                                        ></motion.div>
                                        <div className="flex flex-col flex-grow">
                                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{project.title}</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 mb-4 flex-grow">{project.description}</p>
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {project.techStack.map((tech, i) => (
                                                    <span key={i} className="text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded-full">{tech}</span>
                                                ))}
                                            </div>
                                            <div className="flex items-center gap-4 mt-auto">
                                                <motion.a
                                                    variants={buttonVariants}
                                                    whileHover="hover"
                                                    whileTap="tap"
                                                    className="flex items-center justify-center gap-2 w-full text-center px-4 py-2 text-sm font-semibold rounded bg-primary text-white transition-colors hover:bg-primary/90" href="https://ubm-system.netlify.app/">Live Demo <span className="material-symbols-outlined text-base">open_in_new</span></motion.a>
                                                <motion.a
                                                    variants={buttonVariants}
                                                    whileHover="hover"
                                                    whileTap="tap"
                                                    className="flex items-center justify-center gap-2 w-full text-center px-4 py-2 text-sm font-semibold rounded bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 transition-colors hover:bg-gray-300 dark:hover:bg-gray-700" href="#">GitHub <span className="material-symbols-outlined text-base">code</span></motion.a>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
