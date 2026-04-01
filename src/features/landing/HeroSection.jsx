import { ChevronDown } from 'lucide-react';
import buildingDesktop from '../../assets/images/building.png';
import buildingMobile from '../../assets/images/building-mobile.png';

const HeroSection = ({ scrollToNext }) => {
    return (
        <section className="relative bg-primary overflow-hidden h-screen sm:h-auto">
            <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 h-full sm:h-auto sm:pt-40 sm:pb-0">
                <h1 className="hero-title font-nexa text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-none max-w-2xl" style={{ opacity: 0 }}>
                    Di antara langkah,<br /><span className="text-secondary">pasti ada arah.</span>
                </h1>
                <p className="hero-sub text-white/90 mt-2 text-base sm:text-lg max-w-sm mx-auto leading-relaxed" style={{ opacity: 0 }}>
                    Ruang transisi untuk menata kesiapan dan pilihan, sebelum melangkah lebih jauh.
                </p>
                <button onClick={scrollToNext}
                    className="hero-btn mt-8 w-11 h-11 rounded-full border border-white/30 flex items-center justify-center text-white/60 cursor-pointer hover:text-white hover:bg-gray-50/10 hover:border-white/60"
                    style={{ opacity: 0, animation: 'heroFloat 2.5s ease-in-out infinite' }}>
                    <ChevronDown size={18} />
                </button>
            </div>

            {/* desktop  */}
            <div className="hero-visual hidden sm:block relative w-full -mt-12" style={{ opacity: 0 }}>
                <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#F7F6F2] to-transparent z-10 pointer-events-none" />
                <img src={buildingDesktop} alt="building" className="w-full object-cover object-top block" />
            </div>

            {/* mobile */}
            <div className="hero-visual-mobile sm:hidden absolute bottom-0 left-0 right-0" style={{ opacity: 0 }}>
                <div className="absolute bottom-0 left-0 right-0 h-30 bg-gradient-to-t from-[#F7F6F2] to-transparent z-10 pointer-events-none" />
                <img src={buildingMobile} alt="building" className="w-screen object-cover object-top block" />
            </div>
        </section>
    );
};

export default HeroSection;
