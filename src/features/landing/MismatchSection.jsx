import { useRef } from 'react';

const MISMATCHES = [
    {
        num: '01',
        label: 'Vertical Mismatch',
        desc: 'Ketika tingkat pendidikan tidak selaras dengan pekerjaan yang dijalani.',
        detail: 'Gelar tinggi tidak selalu berarti pekerjaan yang sesuai. Ini bukan soal kemampuan, tetapi sistem yang belum menghubungkan keduanya dengan baik.',
    },
    {
        num: '02',
        label: 'Horizontal Mismatch',
        desc: 'Ketika bidang pekerjaan berbeda dengan jurusan atau keahlian.',
        detail: 'Perpindahan lintas bidang bukan hal yang salah, tetapi tanpa arah yang jelas, transisi ini bisa terasa berat dan tidak terarah.',
    },
];

const MismatchSection = () => {
    const ref = useRef(null);

    return (
        <section ref={ref} className="relative bg-background py-32 px-6 sm:px-16 overflow-hidden">
            <div className="mm-header text-center mb-8 sm:mb-20" style={{ opacity: 0 }}>
                <p className="text-primary text-sm sm:text-base font-semibold tracking-widest uppercase mb-4">
                    Fenomena
                </p>
                <h2 className="text-4xl sm:text-5xl font-bold text-primary leading-tight">
                    Ketidaksesuaian yang<br />Sering Terjadi
                </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
                {MISMATCHES.map(({ num, label, desc, detail }) => (
                    <div key={num} className="mm-card group relative rounded-xl p-8 sm:p-10 bg-white/70" style={{ opacity: 0 }}>
                        <div className="text-primary text-base sm:text-lg font-mono mb-6">{num}</div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 group-hover:text-primary transition">{label}</h3>
                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4">{desc}</p>
                        <p className="text-sm sm:text-base text-gray-400 leading-relaxed">{detail}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MismatchSection;
