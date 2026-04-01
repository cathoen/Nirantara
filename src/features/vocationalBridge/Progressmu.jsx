import { useState } from 'react';
import { BIDANG_LIST, MODULES } from './data';
import Dropdown from '../../components/ui/Dropdown';
import ProgressBar from '../../components/ui/ProgressBar';
import { MessageSquare, ClipboardList, ShieldCheck, Monitor, Brain, Clock, Stethoscope, Factory } from 'lucide-react';

const CATEGORY_ICON = {
    'Etika Kerja': MessageSquare,
    'Standar Industri': ClipboardList,
    'K3': ShieldCheck,
    'Literasi Digital': Monitor,
    'Kemampuan berpikir kritis': Brain,
    'Manajemen Waktu': Clock,
    'K3 Medis': Stethoscope,
    'Manufaktur': Factory,
};

const StatCard = ({ value, unit, label }) => (
    <div className="bg-white rounded-xl p-5">
        <p className="text-2xl sm:text-3xl font-bold text-gray-800">
            {value} <span className="text-base sm:text-lg font-normal text-gray-500">{unit}</span>
        </p>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">{label}</p>
    </div>
);

const Progressmu = () => {
    const [bidang, setBidang] = useState('Teknologi Informasi');
    const modules = MODULES[bidang] || [];

    const totalModul = modules.length;
    const selesai = modules.filter(m => m.status === 'Selesai').length;
    const totalJam = (modules.reduce((acc, m) => acc + m.lessons.filter(l => l.done).reduce((a, l) => a + l.duration, 0), 0) / 60).toFixed(1);
    const badge = modules.filter(m => m.status === 'Selesai').length;

    return (
        <div className="space-y-4">
            <h2 className="font-semibold text-lg sm:text-xl text-gray-800">Progressmu</h2>
            <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base text-gray-500">Bidang:</span>
                <Dropdown value={bidang} options={BIDANG_LIST.map(b => b.label)} onChange={setBidang} dot className="!w-48 sm:!w-56" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <StatCard value={selesai} unit={`/ ${totalModul}`} label="Modul diselesaikan" />
                <StatCard value={11} unit="soal" label="Kuis dijawab benar" />
                <StatCard value={totalJam} unit="jam" label="Total waktu belajar" />
                <StatCard value={badge} unit="badge" label="Sertifikat diraih" />
            </div>

            <div className="bg-white rounded-xl overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-gray-200">
                    <p className="font-bold text-base sm:text-lg text-gray-800">Progress Per Modul</p>
                </div>
                <div className="divide-y divide-gray-200">
                    {modules.map(mod => {
                        const done = mod.lessons.filter(l => l.done).length;
                        const total = mod.lessons.length;
                        const pct = Math.round((done / total) * 100);
                        return (
                            <div key={mod.id} className="flex items-start gap-2 sm:gap-4 px-5 py-4">
                                <div className="w-10 h-10 rounded-lg bg-blue-50 flex-shrink-0 mt-1 flex items-center justify-center">
                                    {(() => { const Icon = CATEGORY_ICON[mod.category]; return Icon ? <Icon className="w-5 h-5 text-primary" /> : null; })()}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm sm:text-base font-medium text-gray-800 mb-1">{mod.title}</p>
                                    <div className="flex items-center gap-2">
                                        <ProgressBar value={done} max={total} />
                                        <p className={`text-sm font-bold flex-shrink-0 sm:hidden ${pct === 100 ? 'text-green-500' : pct === 0 ? 'text-gray-400' : 'text-yellow-500'}`}>{pct}%</p>
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-400 mt-1 block sm:hidden">{done}/{total} pelajaran</p>
                                </div>
                                <div className="text-right flex-shrink-0 w-24 hidden sm:block">
                                    <p className={`text-base font-bold ${pct === 100 ? 'text-green-500' : pct === 0 ? 'text-gray-400' : 'text-yellow-500'}`}>{pct}%</p>
                                    <p className="text-sm text-gray-400">{done}/{total} pelajaran</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Progressmu;
