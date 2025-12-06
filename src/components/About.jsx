import React from 'react';
import backgroundImage from '../assets/iftu.png';

const About = () => {
    return (
        <section className="bg-background-light dark:bg-background-dark font-display">
            <div className="relative flex h-auto w-full flex-col overflow-x-hidden">
                <div className="layout-container flex h-full grow flex-col">
                    <div className="flex flex-1 justify-center py-5 sm:px-4 md:px-10 lg:px-20 xl:px-40">
                        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">

                            {/* About Section */}
                            <div className="flex p-4 @container">
                                <div className="flex w-full flex-col gap-8 @[520px]:flex-row @[520px]:justify-between @[520px]:items-start">

                                    {/* LEFT SIDE IMAGE */}
                                    <div className="flex-shrink-0 mr-auto">
                                        <div
                                            className="aspect-square w-32 h-32 rounded-full bg-cover bg-no-repeat bg-center 
                                            shadow-lg shadow-primary/30 border border-primary/40 
                                            hover:shadow-primary hover:border-primary transition-all duration-300"
                                            data-alt="Professional headshot of Md. Iftakar Ahmed"
                                            style={{ backgroundImage: `url(${backgroundImage})` }}
                                        ></div>
                                    </div>

                                    {/* RIGHT SIDE TEXT */}
                                    <div className="flex flex-col flex-grow gap-4">
                                        <div className="flex flex-col">
                                            <p className="text-slate-800 dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em] mb-2">
                                                Md. Iftakar Ahmed
                                            </p>

                                            <p className="text-primary text-base font-medium leading-normal">
                                                Full Stack Web Developer | MERN Stack Specialist
                                            </p>

                                            <p className="text-slate-600 dark:text-slate-400 text-base font-normal leading-normal mt-3">
                                                As a MERN Stack Developer, I specialize in building dynamic, high-performance web applications from front to back. 
                                                My philosophy revolves around writing clean, efficient, and scalable code to solve complex problems and deliver 
                                                exceptional user experiences. I am passionate about leveraging modern technologies to bring ideas to life.
                                            </p>
                                        </div>

                                        {/* ICON BOXES */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">

                                            {/* Experience */}
                                            <div className="flex items-center gap-4">
                                                <div className="text-white flex items-center justify-center rounded-lg bg-primary/20 shrink-0 size-12">
                                                    <span className="material-symbols-outlined text-primary">workspace_premium</span>
                                                </div>
                                                <div className="flex flex-col justify-center">
                                                    <p className="text-slate-800 dark:text-white text-base font-medium leading-normal line-clamp-1">
                                                        3+ Years of Experience
                                                    </p>
                                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal line-clamp-2">
                                                        Developing production-ready apps.
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Problems Solved */}
                                            <div className="flex items-center gap-4">
                                                <div className="text-white flex items-center justify-center rounded-lg bg-primary/20 shrink-0 size-12">
                                                    <span className="material-symbols-outlined text-primary">rule</span>
                                                </div>
                                                <div className="flex flex-col justify-center">
                                                    <p className="text-slate-800 dark:text-white text-base font-medium leading-normal line-clamp-1">
                                                        100+ Problems Solved
                                                    </p>
                                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal line-clamp-2">
                                                        Delivered robust solutions.
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Hire Me */}
                                            <div className="flex items-center gap-4">
                                                <div className="text-white flex items-center justify-center rounded-lg bg-primary/20 shrink-0 size-12">
                                                    <span className="material-symbols-outlined text-primary">person_check</span>
                                                </div>
                                                <div className="flex flex-col justify-center">
                                                    <p className="text-slate-800 dark:text-white text-base font-medium leading-normal line-clamp-1">
                                                        Why Hire Me?
                                                    </p>
                                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal line-clamp-2">
                                                        A passionate problem-solver.
                                                    </p>
                                                </div>
                                            </div>

                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
