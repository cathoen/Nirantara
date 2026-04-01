import { forwardRef } from 'react';
import StatNumber from './StatNumber';

const StatSection = forwardRef((props, ref) => {
    return (
        <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
            <div className="absolute inset-0 pointer-events-none select-none">
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[56%] text-[30vw] md:text-[20vw] font-black text-gray-900/[0.03] leading-none">
                    7.2M
                </span>
            </div>

            <div className="relative z-10 w-full max-w-4xl mx-auto space-y-20">
                {/* intro */}
                <p data-anim className="text-center text-primary font-light text-base sm:text-lg max-w-lg mx-auto leading-relaxed">
                    Di balik angka, ada <span className="text-primary font-bold">7,2 juta</span> orang di Indonesia yang masih{' '}
                    <span className="text-primary font-bold">mencari arah pekerjaan.</span>
                </p>

                {/* stats */}
                <div data-anim>
                    {[
                        { target: 8.45, label: 'Lulusan SMK' },
                        { target: 5.38, label: 'Sarjana' },
                    ].map(({ target, label }) => (
                        <div key={label} className="flex items-center justify-center py-2 sm:py-4 gap-12">
                            <div className="flex items-baseline gap-3">
                                <StatNumber target={target} suffix="%" className="text-4xl sm:text-6xl lg:text-7xl font-black text-primary tabular-nums" />
                            </div>
                            <div className="text-start">
                                <p className="text-gray-600 text-lg sm:text-4xl">{label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* caption */}
                <p data-anim className="text-center text-primary font-light text-base sm:text-lg max-w-md mx-auto leading-relaxed">
                    Masih mencari arah karier yang tepat. Bukan karena kurang pendidikan, tetapi karena banyak yang belum menemukan arah karier yang tepat.
                </p>
            </div>
        </section>
    );
});

StatSection.displayName = 'StatSection';

export default StatSection;
