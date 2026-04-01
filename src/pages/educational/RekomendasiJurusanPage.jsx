import { useState, useEffect } from 'react';
import PageTitle from '../../components/ui/PageTitle';
import DetailJurusan from '../../features/rekomendasiJurusan/DetailJurusan';
import BestMatchCard from '../../features/rekomendasiJurusan/BestMatchCard';
import JurusanCard from '../../features/rekomendasiJurusan/JurusanCard';
import { JURUSAN } from '../../features/rekomendasiJurusan/data';

const RekomendasiJurusanPage = () => {
    const [selected, setSelected] = useState(null);
    useEffect(() => { window.scrollTo(0, 0); }, [selected]);

    if (selected) return <DetailJurusan jurusan={selected} onBack={() => setSelected(null)} />;

    const best = JURUSAN[0];
    const others = JURUSAN.slice(1);

    return (
        <div className="space-y-6">
            <div>
                <PageTitle title="Rekomendasi Jurusan" />
                <p className="text-sm sm:text-base text-gray-700 mt-1 mb-6">Jurusan yang paling cocok untuk kamu</p>
            </div>

            <BestMatchCard jurusan={best} onSelect={() => setSelected(best)} />

            <div className="space-y-3">
                <h2 className="font-semibold text-lg sm:text-xl text-gray-800">Rekomendasi Lainnya</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {others.map(j => (
                        <JurusanCard key={j.id} jurusan={j} onSelect={() => setSelected(j)} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RekomendasiJurusanPage;
