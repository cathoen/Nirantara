import { useRef } from 'react';

const MissionSection = () => {
    const misiRef = useRef(null);
    const misiWordRefs = useRef([]);

    const misiText = 'Tujuan kami membantu individu menemukan arah dan siap menghadapi masa depan, melalui panduan jurusan, pengembangan potensi, dan persiapan karier.';
    const misiWords = misiText.split(' ');

    return (
        <section
            ref={misiRef}
            className="misi-section px-6 sm:px-12 lg:px-24 w-full h-screen flex items-center justify-center text-center"
        >
            <p className="text-2xl sm:text-4xl leading-relaxed font-semibold font-nexa">
                {misiWords.map((word, i) => (
                    <span
                        key={i}
                        ref={(el) => (misiWordRefs.current[i] = el)}
                        className="misi-word inline-block mr-4"
                    >
                        {word}
                    </span>
                ))}
            </p>
        </section>
    );
};

export default MissionSection;
