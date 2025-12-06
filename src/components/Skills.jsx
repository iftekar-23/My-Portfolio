import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
    const sectionRef = useRef(null);
    const skillCardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            skillCardsRef.current.forEach((card, index) => {
                if (card) {
                    gsap.from(card, {
                        scale: 0.8,
                        opacity: 0,
                        duration: 0.5,
                        ease: 'back.out(1.7)',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 90%',
                        },
                        delay: (index % 5) * 0.1
                    });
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
                staggerChildren: 0.1
            }
        }
    };

    const cardVariants = {
        hover: {
            scale: 1.1,
            rotate: [0, -5, 5, 0],
            transition: {
                duration: 0.3,
                rotate: {
                    duration: 0.5
                }
            }
        }
    };

    const categoryVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6, ease: 'easeOut' }
        }
    };

    return (
        <section ref={sectionRef} className="bg-background-light dark:bg-background-dark font-display" id="skills">
            <div className="layout-container flex flex-col justify-center py-5 sm:px-4 md:px-10 lg:px-20 xl:px-40">
                <div className="layout-content-container flex flex-col max-w-[960px] mx-auto w-full">
                    <div className="w-full mt-12">
                        <motion.h2
                            initial={{ opacity: 0, y: -30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="text-slate-800 dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5"
                        >
                            My Tech Stack & Skills
                        </motion.h2>
                        <div className="flex flex-col gap-8 p-4">
                            {/* Frontend */}
                            <div>
                                <motion.h3
                                    variants={categoryVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="text-slate-700 dark:text-slate-300 text-lg font-semibold mb-4"
                                >
                                    Frontend
                                </motion.h3>
                                <motion.div
                                    variants={containerVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                                >
                                    {[
                                        { name: "React", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuAqTEJ_gnkdIVPs92wkzq6zxa9hJp6EwmVS4fwW-wzXggwCVzxZPA9MtN0zsS29kfo0oWN9uWNmuIXe99rn3pDs4mbhk_Nz7tMIj683KawMNTDaOT03ArBrm5Xc87nbxNTqIPflOh4w_2fpTNUcdt3mvt4b9XCQnUaIjughCfk0L8Ru7CqusXJt_HjPTnzR1GbNSOGhZq_CE0xCKWakRuo5mx5mmSUtCwusf7ZSZW7IU3e5Z3MzW2_laVBnFrvYwZcznGjaYkqYjg" },
                                        { name: "Redux", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuC35r5Cg9MY7q6EXNFnoaM9oNi0DPj2VthN5euUy5ldXXZ974S6ipv0tKSqEKdkkkk5laXgbE6PuCZ-2j6FykPbYunzk8S8TAFEndlUXc-rwfIaC3mjBOIZrFtmXtC9CRQbi4HKFyUV_5GdrfvSyBefOkcBtEZXgW4SiAJMZRLi-ufubKgSbrpwHEHtcoHwlgr0ewMpFSGlKbWKpGEpR0gH7Y5xG3P5JgccqCttJIQU2NDQGCl5fdboxiEdPjj3jpnzaiBc0TvM6w" },
                                        { name: "Next.js", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuiiRShTtaeDwlVOEcVGyUSGT6yKjnu7oD8Fn3OVUraUe3iO1GZiVM0nEJwsfEjAxNWhXLVjI4uPVlWWlRMpKU82J--KJZq06oduR7Gxo-38vxexEb3kZ_E9yuR4DjNMupJsGB1Tv1EE_L4wzZeZtEcjA9BrAZuLeruosbyznMpsSCBUnkCQUmlMSs5MRT5WsxQH_y-bL-O0YMybnlDhPYORPNTmiI7HbE0WXyUplSbD4SjEAP18bQLwEddaWcdnm5Faludq818Q" },
                                        { name: "Tailwind CSS", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4shw_dVc4acRu4XZgMSSnswKksA2IxPBb5goraxui9CKYJI-7lG2ZvFBI4Q1i3TVa52BrYzknGkXt2Al69-QL59SBH4Eadt-hz18yk-_XS5X9e6Ti9RArOlItpHtE7OyADiadKmaAYFYBZVwV1vC3yEteAtaKPCNL_VczVOuiblPLEVLlWXSmV8P5inNG1FzR1rukzrlimm-JvXQl-xrT4Lhwn2ZHFF2X76mkvhCqiQ0y5iH69ovgltb7ZJ7tcVFB2pjVRQM0Ow" }
                                    ].map((skill, index) => (
                                        <motion.div
                                            key={index}
                                            ref={el => skillCardsRef.current[index] = el}
                                            variants={cardVariants}
                                            whileHover="hover"
                                            className="flex flex-col items-center justify-center gap-2 p-4 bg-white dark:bg-slate-900/50 rounded transition-transform duration-300 hover:shadow-lg hover:shadow-primary/20 cursor-pointer"
                                        >
                                            <motion.img
                                                whileHover={{ rotate: 360 }}
                                                transition={{ duration: 0.6 }}
                                                className="h-10 w-10" data-alt={`${skill.name} logo`} src={skill.icon} alt={skill.name} />
                                            <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">{skill.name}</p>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>
                            {/* Backend */}
                            <div>
                                <motion.h3
                                    variants={categoryVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="text-slate-700 dark:text-slate-300 text-lg font-semibold mb-4"
                                >
                                    Backend
                                </motion.h3>
                                <motion.div
                                    variants={containerVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                                >
                                    {[
                                        { name: "Node.js", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6IX_-HIY9ZXMAISF7yrNTwu59K741-3r2OLKXI9__lhJtO3dR0cZcCj6aYrx0XwHflL98chyY5NsU7lM0Lkn-WDLI0KAyJpPJAd-rKERmbkM9tcVSw6wTZ8rDc5QNIwB-FYaCLIKdhiW2rE1tr1ihbqAF9Herx-Ks6wTnZkRCEdQpdQNZa1Xotp7XokU6fyxXhhy2fU293jNcwwDDn7TlBXsGajBXfSo6DvNiwINKBR1EGwoY48J4IZCWPFfu4H79OK7_NgkMeg" },
                                        { name: "Express.js", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuDb7dra9F8i8OEhVuEebJXYup09OzQvJFftd3mBVTFQD0ig64I0XZ_aCXsW9CPCccsC-nhG9uQN_39nVqncG9W3zG8ZRdupo1GDJW0Eise_KlJjxLvFYjhuaL8w9r6uHbd8zO3HTdjAhE4ZsiorHrCCOkcvQYB4B6dDkwVOdooZ04DXsyfRNZpQJsmf3znV_hf--dNRADVFtr2dkkcitUGPnWiwf9T3J1-pJZo5pBNln4n0yNhG7T5UkzNosN8vk5rM_aAz9NLA-Q" }
                                    ].map((skill, index) => (
                                        <motion.div
                                            key={index}
                                            ref={el => skillCardsRef.current[index + 4] = el}
                                            variants={cardVariants}
                                            whileHover="hover"
                                            className="flex flex-col items-center justify-center gap-2 p-4 bg-white dark:bg-slate-900/50 rounded transition-transform duration-300 hover:shadow-lg hover:shadow-primary/20 cursor-pointer"
                                        >
                                            <motion.img
                                                whileHover={{ rotate: 360 }}
                                                transition={{ duration: 0.6 }}
                                                className="h-10 w-10" data-alt={`${skill.name} logo`} src={skill.icon} alt={skill.name} />
                                            <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">{skill.name}</p>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>
                            {/* Database */}
                            <div>
                                <motion.h3
                                    variants={categoryVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="text-slate-700 dark:text-slate-300 text-lg font-semibold mb-4"
                                >
                                    Database
                                </motion.h3>
                                <motion.div
                                    variants={containerVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                                >
                                    {[
                                        { name: "MongoDB", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzcG8wCd9Df4CDLHQgyoixvyFqDuwU4SsbNM9OTUtAXVoXeo_Ag2Meb3-5RR2zz6jTMXzYQ9Fs_RWkaPxD8Zqrt5ABSqcCOebNHjviHCmzFuR34sJKHNwTnXny643529PO_i4hsbBFMC2C8xAYWvYmjShnBydNwPraDhHmm0i8wbiu9Wo1R6NfPIFA4H81QxapOJNpqBvzqc_B2Snw8OORzsqdDUxwE7zdK5R56P5iP_D8Dr1NiPvZN0FmjGIjz5cHuAkXvsDslA" },
                                        { name: "Mongoose", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeHzhX2b4a_pVIE902ZBiQks0fp5UZ0FQ4ChpSs_xt_cnTMrtO8lZLlDJWVD3DfZ5_fk4BZKneBX91VVmGLIaY1wgsW-LQvw0T8rwskozKqC1ZAW1PIA84OTFFlCLan6VwiIm58FVANBHV6zqpwkIJ99cFOYlb-DB96LfhTrG53YDY2XrQp5KQMPk8blJGXaHUIBp4shtiOuH4p4nApLrNsChJjF251cPvBIVRqS7N2jzbLmo3FNvgOz6L2T83YX-7HQjnLeyabA" }
                                    ].map((skill, index) => (
                                        <motion.div
                                            key={index}
                                            ref={el => skillCardsRef.current[index + 6] = el}
                                            variants={cardVariants}
                                            whileHover="hover"
                                            className="flex flex-col items-center justify-center gap-2 p-4 bg-white dark:bg-slate-900/50 rounded transition-transform duration-300 hover:shadow-lg hover:shadow-primary/20 cursor-pointer"
                                        >
                                            <motion.img
                                                whileHover={{ rotate: 360 }}
                                                transition={{ duration: 0.6 }}
                                                className="h-10 w-10" data-alt={`${skill.name} logo`} src={skill.icon} alt={skill.name} />
                                            <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">{skill.name}</p>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>
                            {/* Tools & Others */}
                            <div>
                                <motion.h3
                                    variants={categoryVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="text-slate-700 dark:text-slate-300 text-lg font-semibold mb-4"
                                >
                                    Tools & Others
                                </motion.h3>
                                <motion.div
                                    variants={containerVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                                >
                                    {[
                                        { name: "JavaScript", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnXy7T2d8o-iQ6EbKR20alZXY-Pf0bi86_tGNJR11HsArD0z-oXIfeH3v6FrcuelEMPMIpV_Z42b2X44MDZ0aTPoV6IdiBm-INr-ELOSA24PBaghJYaY34l46_8sKkL-peTswDQx-yfLiGIaihZGz7hhaWQTPTWxWEiFlzcSniHK_TGbauYiJXZnJZFFdYRNRJc6IaxB9CJImaASO22E05SvZ80DocyxKrx1l-6i3qaRqr0nXsa3XUkaXsVVruoCbSklZdokRN5g" },
                                        { name: "TypeScript", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuAqMsA1HQe1SfItE86wV1suhNrVzSuuIDdYYfexs392jkkzDq517lwsd7SJs2UkPa-BF1nXEoyuPNiHn-6Xd8HpktYXRSU-hPbz5LVeR22cvfHEJeHUmOXsZ_ms__DmJy15kd8D8U1lqahSMxdXU5uzo2YYW3D2TgsMlF0X8TZERg2MQ6Ha03xLMHhvePaD2AycNv0o8z9-Bn8bT_r_wpBOBYyIbWeCzEblQ19YBWwdOy_P-Grq-ge32XpDniMPzKwlAO6lyt4Fhw" },
                                        { name: "Git", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuDndkjjaNfMvVqYYbMvdbJS__FqiC1bht7B9rmCnNWbIhSvDKV_eb43ahssmxhO0LCJOSHKzS4VwaHf6pzzCivmg2PxvJqUWyNluyuQ0rF0TExI4BTOWpVDWeGLfF8DMH93kLdrudLd9PqRJfV6kCFauxIPUFpT96RcZPpXZIYmlYqf6o8pJBmZ8d3hlG41UUT2x5Rmkz2sZOxig3AYCiHPy5t8LXyrYKsZjdZq2cp3gbzCQj0PrF99YQseO-Z2GgqwZeuU0OlKLA" },
                                        { name: "GitHub", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuDO0S6b9FzkXPRmXJbu8zHLf6KgynyeTfWT-jPDb20tjT36rcROuu-yWIRlcTHt1c34VzUvauQDUID3vGpRE7TutxsQ1Bk1r9eOZHcJG_s-s9ciyAVIjQRhccBE7TI7MQyYIVGe_Z_yIDfAmKbgQ-u0WHuY-LITCjRFHCwk01h3Gz2HAda8x7Y6H_kNWCNoX8RAptCXhgqFPQlo0IXrV8Mk_DxWGdSJem0zXcdBDlDvZCUHTfhHK3KipmjZIjp0Dk40w2-q4V0LDw" },
                                        { name: "VS Code", icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQxJVBCYZE1LMOjcXNdH5rBflY7U9ZGkqtOPzDNikc-xBe98Z_MMP_B4CUS5uoPhxM_K7JGglk-3qE0UANN3NxjmiIp0ItfS1dh7QaPfwvMgsNBSZxgJN_oIxlwSfr5Xe-5gG1A_d5J6Qla6d--rh9gTVLyv908wEYQmpTSotpQ7YSj83jxJIdhOZi59iyPVS8DrxNq_7J5I7Lp0JPp7yDmT5e6uSeWFKBrrGKfyClokVcwPgcWLvjaoaCIwLeCCCp8ckLMCiW6A" }
                                    ].map((skill, index) => (
                                        <motion.div
                                            key={index}
                                            ref={el => skillCardsRef.current[index + 8] = el}
                                            variants={cardVariants}
                                            whileHover="hover"
                                            className="flex flex-col items-center justify-center gap-2 p-4 bg-white dark:bg-slate-900/50 rounded transition-transform duration-300 hover:shadow-lg hover:shadow-primary/20 cursor-pointer"
                                        >
                                            <motion.img
                                                whileHover={{ rotate: 360 }}
                                                transition={{ duration: 0.6 }}
                                                className="h-10 w-10" data-alt={`${skill.name} logo`} src={skill.icon} alt={skill.name} />
                                            <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">{skill.name}</p>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
