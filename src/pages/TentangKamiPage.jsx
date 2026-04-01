import { useState, useEffect } from 'react';
import Navbar from '../components/ui/Navbar';
import Footer from '../components/ui/Footer';
import Loader from '../components/ui/Loader';
import HeroSection from '../features/tentang-kami/HeroSection';
import FocusSection from '../features/tentang-kami/FocusSection';
import MissionSection from '../features/tentang-kami/MissionSection';
import { initHeroAnimations, initFocusAnimations, initMissionAnimations } from '../features/tentang-kami/animations';

export default function TentangKamiPage() {
    const [loading, setLoading] = useState(() => {
        return !sessionStorage.getItem('tentangKamiLoaded');
    });

    useEffect(() => {
        if (loading) {
            const timer = setTimeout(() => {
                setLoading(false);
                sessionStorage.setItem('tentangKamiLoaded', 'true');
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [loading]);

    useEffect(() => {
        if (!loading) {
            const timer = setTimeout(() => {
                initHeroAnimations();
                initFocusAnimations();
                initMissionAnimations();
            }, 100);
            return () => clearTimeout(timer);
        }
    }, [loading]);

    return (
        <div className="bg-background font-sans overflow-x-hidden">
            <Loader loading={loading} />
            <Navbar />
            <HeroSection />
            <FocusSection />
            <MissionSection />
            <Footer />
        </div>
    );
}
