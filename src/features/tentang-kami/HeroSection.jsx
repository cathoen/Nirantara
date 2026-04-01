import { useRef } from 'react';
import heroBg from '../../assets/images/tentang-kami.png';

const HeroSection = () => {
    const heroTitleRef = useRef(null);
    const heroSubtitleRef = useRef(null);

    return (
        <section
            className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
            style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
            <div className="absolute inset-0 bg-[#1F3A6F] opacity-70 z-10" />
            <div className="relative z-20 max-w-2xl mx-auto">
                <h1
                    ref={heroTitleRef}
                    className="hero-title font-nexa text-4xl sm:text-5xl lg:text-6xl font-medium text-white"
                    style={{ opacity: 0 }}
                >
                    Kenal Lebih Jauh <br />
                    <span className="text-secondary">Tentang Kami</span>
                </h1>
                <p
                    ref={heroSubtitleRef}
                    className="hero-subtitle text-white/90 mt-6 text-base sm:text-lg mx-auto leading-relaxed"
                    style={{ opacity: 0 }}
                >
                    Nggak harus punya semua jawaban, yang penting tahu arah. Nirantara bantu kamu kenali potensi,
                    pilih jalan, dan siapin masa depanmu. Tanpa ribet, tanpa ikut arus.
                </p>
            </div>
        </section>
    );
};

export default HeroSection;
