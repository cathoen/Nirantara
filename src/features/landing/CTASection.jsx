import Button from '../../components/ui/Button';

const CTASection = ({ goToApp }) => {
    return (
        <section className="relative bg-background flex flex-col items-center justify-center px-6 py-32 overflow-hidden">
            <div className="hero-scroll absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
                <div className="hero-scroll-top text-[18vw] sm:text-[16vw] font-black text-gray-900/[0.02] leading-none whitespace-nowrap">
                    TENTUKAN
                </div>

                <div className="hero-scroll-bottom text-[18vw] sm:text-[16vw] font-black text-gray-900/[0.02] leading-none whitespace-nowrap sm:-mt-8">
                    ARAHMU!
                </div>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto text-center">
                <div className="overflow-hidden mb-8">
                    <h2 data-anim className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1]">
                        Siap Menentukan<br />
                        <span className="relative inline-block">
                            <span className="relative z-10 text-primary italic">Arahmu?</span>
                            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 20" fill="none">
                                <path d="M5 15Q150 5 295 15" stroke="#yourPrimaryColorCode" strokeWidth="4" strokeLinecap="round" className="opacity-30" />
                            </svg>
                        </span>
                    </h2>
                </div>

                <p data-anim className="text-gray-500 text-base sm:text-lg max-w-md mx-auto mb-12">
                    Temukan arah yang sesuai dengan kemampuan dan minatmu melalui Nirantara.
                </p>

                <div data-anim className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <Button onClick={goToApp}
                        className="group relative bg-primary text-white font-bold rounded-full px-12 py-3 overflow-hidden transition-all hover:scale-105 active:scale-95">
                        <span className="relative z-10">Start Your Journey</span>
                        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
