import { useState, useRef, useEffect } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { CATEGORY_COLORS, CATEGORY_ICON, RADIUS_OPTIONS } from './data';

const FilterPanel = ({ radius, setRadius, filterKategori, setFilterKategori, filterTipe, setFilterTipe, activeFilterCount, toggleSet }) => {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    return (
        <div className="relative ml-auto" ref={ref}>
            <button
                onClick={() => setOpen(o => !o)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                    activeFilterCount > 0 ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
            >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filter
                {activeFilterCount > 0 && <span className="bg-white text-primary rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold">{activeFilterCount}</span>}
            </button>

            {open && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 z-50 p-4 space-y-4">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-gray-800">Filter</p>
                        {activeFilterCount > 0 && (
                            <button onClick={() => { setFilterKategori(new Set()); setFilterTipe(new Set()); setRadius('1 km'); }} className="text-xs text-primary font-medium cursor-pointer">Reset</button>
                        )}
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Radius</p>
                        <div className="flex flex-wrap gap-1.5">
                            {RADIUS_OPTIONS.map(r => (
                                <button key={r} onClick={() => setRadius(r)} className={`text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${radius === r ? 'bg-primary text-white border-primary' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}>{r}</button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Kategori</p>
                        <div className="flex flex-wrap gap-1.5">
                            {Object.keys(CATEGORY_COLORS).map(cat => {
                                const Icon = CATEGORY_ICON[cat];
                                return (
                                    <button key={cat} onClick={() => toggleSet(setFilterKategori, cat)} className={`text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${filterKategori.has(cat) ? 'bg-primary text-white border-primary' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}>
                                        <Icon className="w-3 h-3 inline mr-1" />{cat}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Tipe Kerja</p>
                        <div className="flex flex-wrap gap-1.5">
                            {['Full Time', 'Part Time', 'Magang'].map(tipe => (
                                <button key={tipe} onClick={() => toggleSet(setFilterTipe, tipe)} className={`text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${filterTipe.has(tipe) ? 'bg-primary text-white border-primary' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}>{tipe}</button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FilterPanel;
