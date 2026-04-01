const CHALLENGES = [
    {
        num: '01',
        title: 'Akses Informasi Tidak Merata',
        desc: 'Tidak semua orang memiliki akses yang sama terhadap informasi karier, pelatihan, dan peluang kerja yang relevan.'
    },
    {
        num: '02',
        title: 'Kurikulum Belum Selaras Industri',
        desc: 'Banyak program pendidikan belum sepenuhnya mencerminkan kebutuhan dunia kerja yang terus berkembang.'
    },
    {
        num: '03',
        title: 'Minimnya Panduan Transisi',
        desc: 'Lulusan sering kali tidak memiliki mentor atau sistem yang membantu mereka menavigasi perpindahan bidang karier.'
    },
];

const ChallengeSection = () => {
    return (
        <section className="relative bg-background py-32 px-6 sm:px-16 overflow-hidden">
            <div className="max-w-5xl mx-auto relative z-10">
                {/* header */}
                <div className="challenge-title mb-8 sm:mb-20 text-center" style={{ opacity: 0 }}>
                    <p className="text-primary text-sm sm:text-base font-semibold tracking-widest uppercase mb-4">
                        Tantangan
                    </p>
                    <h2 className="text-4xl sm:text-5xl font-bold text-primary leading-tight">
                        Mengapa Transisi Karier<br />Terasa Berat?
                    </h2>
                </div>

                {/* list */}
                <div className="divide-y divide-gray-200">
                    {CHALLENGES.map((item) => (
                        <div
                            key={item.num}
                            className="challenge-row group flex flex-col sm:flex-row sm:items-center sm:gap-10 py-10 transition-all duration-300"
                            style={{ opacity: 0 }}
                        >
                            {/* number - desktop only */}
                            <span className="hidden sm:block text-primary text-base sm:text-lg font-mono tracking-widest flex-shrink-0">
                                {item.num}
                            </span>

                            {/* content */}
                            <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-12">
                                <h3 className="text-base sm:text-lg font-semibold text-gray-900 min-w-[240px] group-hover:text-primary transition-colors duration-300">
                                    <span className="sm:hidden text-primary text-base sm:text-lg font-mono tracking-widest mr-3">{item.num}</span>
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ChallengeSection;
