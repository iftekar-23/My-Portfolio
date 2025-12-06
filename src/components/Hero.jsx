import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import Tilt from 'react-parallax-tilt';
import MagneticButton from './MagneticButton';
import { Link } from 'react-router-dom';

const Hero = () => {
    const heroRef = useRef(null);
    const imageRef = useRef(null);
    const gradientRef = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 150 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    const rotateX = useTransform(y, [-0.5, 0.5], [7, -7]);
    const rotateY = useTransform(x, [-0.5, 0.5], [-7, 7]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const rect = heroRef.current?.getBoundingClientRect();
            if (rect) {
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const x = (e.clientX - centerX) / rect.width;
                const y = (e.clientY - centerY) / rect.height;
                
                mouseX.set(x);
                mouseY.set(y);
                setMousePosition({ x: e.clientX, y: e.clientY });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);

        // GSAP animations for background gradients
        const ctx = gsap.context(() => {
            gsap.to(gradientRef.current?.children, {
                scale: 1.1,
                duration: 3,
                ease: 'power1.inOut',
                stagger: 0.5,
                repeat: -1,
                yoyo: true
            });

            // Floating animation for the image
            gsap.to(imageRef.current, {
                y: -20,
                duration: 2.5,
                ease: 'power1.inOut',
                repeat: -1,
                yoyo: true
            });
        }, heroRef);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            ctx.revert();
        };
    }, [mouseX, mouseY]);

    // Framer Motion variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.6, -0.05, 0.01, 0.99]
            }
        }
    };

    const imageVariants = {
        hidden: { opacity: 0, scale: 0.8, rotate: -10 },
        visible: {
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: {
                duration: 1,
                ease: [0.6, -0.05, 0.01, 0.99]
            }
        }
    };

    const buttonVariants = {
        hover: {
            scale: 1.05,
            transition: {
                duration: 0.3,
                ease: 'easeInOut'
            }
        },
        tap: {
            scale: 0.95
        }
    };

    return (
        <section ref={heroRef} className="relative py-24 lg:py-40 overflow-hidden">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(to_bottom,white_10%,transparent_90%)]"
            ></motion.div>
            <div ref={gradientRef} className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,#0d59f233,transparent)]"></div>
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(circle_600px_at_0_100%,#0d59f21a,transparent)]"></div>
                <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(circle_600px_at_100%_100%,#0d59f21a,transparent)]"></div>
            </div>
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-col gap-10 text-center lg:text-left"
                    >
                        <div className="flex flex-col gap-6">
                            <motion.h1
                                variants={itemVariants}
                                className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 leading-tight"
                            >
                                MERN Stack Web Developer
                            </motion.h1>
                            <motion.p
                                variants={itemVariants}
                                className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                            >
                                Building scalable, user-focused applications with clean code and strong logic.
                            </motion.p>
                        </div>
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-wrap justify-center lg:justify-start gap-4"
                        >
                            <MagneticButton className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-primary text-white text-base font-bold tracking-wide hover:bg-primary/90 transition-colors duration-300 relative group">
                                <span className="truncate relative z-10">Hire Me</span>
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    initial={{ scale: 0 }}
                                    whileHover={{ scale: 1 }}
                                    transition={{ duration: 0.4 }}
                                />
                            </MagneticButton>
                            <MagneticButton className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-white/10 text-white text-base font-bold tracking-wide hover:bg-white/20 transition-colors duration-300 backdrop-blur-sm border border-white/20">
                                <Link className="truncate">View Projects</Link>
                            </MagneticButton>
                        </motion.div>
                    </motion.div>
                    <motion.div
                        variants={imageVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex justify-center items-center"
                        style={{
                            rotateX,
                            rotateY,
                            transformStyle: 'preserve-3d'
                        }}
                    >
                        <Tilt
                            tiltMaxAngleX={15}
                            tiltMaxAngleY={15}
                            perspective={1000}
                            scale={1.05}
                            transitionSpeed={2000}
                            gyroscope={true}
                            className="w-full max-w-md"
                        >
                            <div
                                ref={imageRef}
                                className="w-full aspect-square bg-white/5 rounded-xl border border-white/10 p-4 shadow-2xl shadow-primary/20 backdrop-blur-sm"
                                style={{ transform: 'translateZ(50px)' }}
                            >
                                <div
                                    className="w-full h-full bg-center bg-no-repeat bg-contain rounded-lg relative overflow-hidden"
                                    data-alt="A stylized 3D illustration of a developer working on a futuristic computer interface with glowing code snippets."
                                    style={{
                                        backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAjxwLlCMv1Xji3St5uI4eGFVLY5W08065m7-gH7relM5kFJYNmijFEmDY69VfZIGTOaXI6M0p3z34-S79heolfPnlzvq1eZUlaDRBdfdLzvOZshDlFtoTHyjR3ZMlXKmCALEztPm9z-MkSU4cLlQeSd3I5bmBPuEk6jGfNNOrarKIoKa00stWD5KXMu-5dwArRItz_cpdeH3D1EjDsC9ZlOPlcPFLOntPPbQgGkWH2k-Vf2_QDU6gX61I0776bu8BxOANziq9Q_A")',
                                        backgroundSize: 'cover'
                                    }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
                                </div>
                            </div>
                        </Tilt>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
