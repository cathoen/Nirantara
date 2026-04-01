import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/ui/Navbar';
import Footer from '../components/ui/Footer';
import Loader from '../components/ui/Loader';
import HeroSection from '../features/landing/HeroSection';
import StatSection from '../features/landing/StatSection';
import MismatchSection from '../features/landing/MismatchSection';
import ChallengeSection from '../features/landing/ChallengeSection';
import CTASection from '../features/landing/CTASection';
import { initHeroAnimations, initScrollAnimations, initSectionAnimations, initMismatchAnimations } from '../features/landing/animations';

const LandingPage = () => {
    const [loading, setLoading] = useState(() => {
        return !sessionStorage.getItem('landingLoaded');
    });
    const navigate = useNavigate();
    const goToApp = () => navigate('/signup');
    const statSectionRef = useRef(null);

    const scrollToNext = () => {
        const target = statSectionRef.current;
        if (!target) return;
        const start = window.scrollY;
        const end = target.getBoundingClientRect().top + start;
        const duration = 800;
        const startTime = performance.now();
        const ease = t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        const step = now => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            window.scrollTo(0, start + (end - start) * ease(progress));
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };

    useEffect(() => {
        if (loading) {
            const timer = setTimeout(() => {
                setLoading(false);
                sessionStorage.setItem('landingLoaded', 'true');
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [loading]);

    useEffect(() => {
        initHeroAnimations(loading);
    }, [loading]);

    useEffect(() => {
        initScrollAnimations(loading);
    }, [loading]);

    useEffect(() => {
        initMismatchAnimations(loading);
    }, [loading]);

    useEffect(() => {
        initSectionAnimations(loading);
    }, [loading]);

    return (
        <div className="bg-background font-sans overflow-x-hidden">
            <Loader loading={loading} />
            <Navbar />
            <HeroSection scrollToNext={scrollToNext} />
            <StatSection ref={statSectionRef} />
            <MismatchSection />
            <ChallengeSection />
            <CTASection goToApp={goToApp} />
            <Footer />
        </div>
    );
};

export default LandingPage;
