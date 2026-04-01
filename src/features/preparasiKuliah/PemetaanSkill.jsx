import { useState } from 'react';
import { JURUSAN_LIST, ROADMAP } from './data';
import Dropdown from '../../components/ui/Dropdown';

const PemetaanSkill = () => {
    const [jurusan, setJurusan] = useState('Informatika');
    const selected = JURUSAN_LIST.find(j => j.label === jurusan);
    const roadmap = ROADMAP[jurusan] || [];

    return (
        <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 space-y-3">
                <h2 className="text-xl font-semibold text-gray-800">Target Jurusan</h2>
                <Dropdown value={jurusan} options={JURUSAN_LIST.map(j => j.label)} onChange={setJurusan} className="w-full !font-medium !text-sm sm:!text-base" />
                <p className="text-sm text-gray-600">{selected?.desc}</p>
            </div>

            <div className="bg-white rounded-xl p-6 space-y-4">
                <h2 className="text-xl font-semibold text-gray-800">Roadmap</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    {roadmap.map((step, i) => (
                        <div key={step} className="space-y-2">
                            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                                {i + 1}
                            </div>
                            <p className="text-sm font-medium text-gray-800">{step}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PemetaanSkill;
