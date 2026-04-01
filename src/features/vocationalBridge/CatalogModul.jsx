import { useState, useEffect } from 'react';
import { BIDANG_LIST, MODULES } from './data';
import Dropdown from '../../components/ui/Dropdown';
import ModuleCard from './components/ModuleCard';
import LessonList from './components/LessonList';

const STORAGE_KEY = 'vokasi-lessons';

const loadProgress = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
};

const getModuleStatus = (modId, lessons, progress) => {
    const modProgress = progress[modId] || {};
    const doneCount = lessons.filter(l => modProgress[l.id]).length;
    if (doneCount === 0) return 'Belum';
    if (doneCount === lessons.length) return 'Selesai';
    return 'In progress';
};

const CatalogModul = () => {
    const [bidang, setBidang] = useState('Teknologi Informasi');
    const [selectedMod, setSelectedMod] = useState(null);
    const [progress, setProgress] = useState(loadProgress);
    useEffect(() => { window.scrollTo(0, 0); }, [selectedMod]);

    const STATUS_ORDER = { 'In progress': 0, 'Belum': 1, 'Selesai': 2 };
    const modules = [...(MODULES[bidang] || [])].sort((a, b) =>
        STATUS_ORDER[getModuleStatus(a.id, a.lessons, progress)] - STATUS_ORDER[getModuleStatus(b.id, b.lessons, progress)]
    );

    if (selectedMod) return (
        <LessonList
            mod={selectedMod}
            progress={progress}
            onProgressChange={setProgress}
            onBack={() => setSelectedMod(null)}
        />
    );

    return (
        <div className="space-y-4">
            <h2 className="font-semibold text-lg sm:text-xl text-gray-800">Pilih Modul</h2>
            <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base text-gray-500">Bidang:</span>
                <Dropdown value={bidang} options={BIDANG_LIST.map(b => b.label)} onChange={setBidang} dot className="!w-48 sm:!w-56" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {modules.map(mod => (
                    <ModuleCard
                        key={mod.id}
                        mod={mod}
                        status={getModuleStatus(mod.id, mod.lessons, progress)}
                        onClick={() => setSelectedMod(mod)}
                    />
                ))}
            </div>
        </div>
    );
};

export default CatalogModul;
