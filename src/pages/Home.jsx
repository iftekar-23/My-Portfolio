import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Services from '../components/Services';
import Contact from '../components/Contact';

const Home = () => {
    return (
        <div className="flex flex-col w-full">
            <section id="hero">
                <Hero />
            </section>
            <section id="about">
                <About />
            </section>
            <section id="skills">
                <Skills />
            </section>
            <section id="projects">
                <Projects />
            </section>
            <section id="experience">
                <Experience />
            </section>
            <section id="services">
                <Services />
            </section>
            <section id="contact">
                <Contact />
            </section>
        </div>
    );
};

export default Home;
