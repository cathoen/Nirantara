import { useRef } from 'react';
import { Compass, TrendingUp, Briefcase } from 'lucide-react';

const FOCUSES = [
    { icon: Compass, number: '01', title: 'Cari arah jurusan', desc: 'Temukan pilihan jurusan yang sesuai dengan minat dan potensi diri.' },
    { icon: TrendingUp, number: '02', title: 'Upgrade potensi', desc: 'Kembangkan skill dan kemampuan yang relevan secara bertahap.' },
    { icon: Briefcase, number: '03', title: 'Bangun karier', desc: 'Persiapan untuk masuk ke dunia kerja dengan lebih siap dan terarah.' },
];

const FocusSection = () => {
    const fokusHeadingRef = useRef(null);
    const fokusCardRef = useRef(null);
    const fokusCardRefs = useRef([]);

    return (
        <section className="relative z-10 -mt-32 px-4 sm:px-12 lg:px-24 mb-16">
            <div className="bg-white rounded-xl shadow-[0_8px_48px_rgba(31,58,111,0.08)] px-8 sm:px-14 py-16 max-w-6xl mx-auto">
                <div ref={fokusHeadingRef} className="fokus-heading text-center mb-14" style={{ opacity: 0 }}>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-primary">Fokus Utama Nirantara</h2>
                </div>
                <div ref={fokusCardRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {FOCUSES.map(({ icon: Icon, number, title, desc }, idx) => (
                        <div
                            key={title}
                            ref={(el) => (fokusCardRefs.current[idx] = el)}
                            className="fokus-card rounded-xl p-8 bg-[#F7F8FC] flex flex-col gap-4"
                            style={{ opacity: 0 }}
                        >
                            <div className="flex items-start justify-between">
                                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                                    <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                                </div>
                                <span className="text-5xl font-black text-primary leading-none select-none">{number}</span>
                            </div>
                            <div>
                                <p className="font-medium text-gray-800 text-lg sm:text-xl mb-2">{title}</p>
                                <p className="text-gray-500 text-sm sm:text-base leading-relaxed">{desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FocusSection;
