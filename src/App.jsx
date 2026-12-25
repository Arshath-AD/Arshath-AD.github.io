import React, { useEffect } from 'react';
import { ReactLenis, useLenis } from '@studio-freight/react-lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MeetMe from './components/MeetMe';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ClientWork from './components/ClientWork';
import Extracurricular from './components/Extracurricular';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import MobileSidebar from './components/MobileSidebar';
import './animations.css';

/* ─── Consistent anchor scrolling via Lenis ──────────────── */
const AnchorSmoothScroll = () => {
    const lenis = useLenis();

    useEffect(() => {
        const handleSmoothScroll = (e) => {
            const target = e.target.closest('a[href^="#"]');
            if (!target) return;
            const id = target.getAttribute('href');
            if (!id || id === '#') return;
            const element = document.querySelector(id);
            if (!element) return;
            e.preventDefault();
            if (lenis) {
                lenis.scrollTo(id);
            } else {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        };
        document.addEventListener('click', handleSmoothScroll);
        return () => document.removeEventListener('click', handleSmoothScroll);
    }, [lenis]);

    return null;
};

function App() {
    return (
        <ReactLenis root options={{ lerp: 0.08, smoothWheel: true }}>
            <AnchorSmoothScroll />
            <CustomCursor />
            <MobileSidebar />
            <Navbar />
            <Hero />
            <About />
            <MeetMe />
            <Skills />
            <Projects />
            <ClientWork />
            <Extracurricular />
            <Contact />
        </ReactLenis>
    );
}

export default App;
