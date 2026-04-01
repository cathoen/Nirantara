import { CATEGORY_COLORS } from './data';

const MapLegend = ({ activeCategories, onToggle }) => (
    <div className="absolute top-3 left-3 z-[500] bg-white rounded-xl shadow-md p-3 space-y-1.5 w-auto">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Kategori</p>
        {Object.entries(CATEGORY_COLORS).map(([label, color]) => (
            <button
                key={label}
                onClick={() => onToggle(label)}
                className={`flex items-center gap-2 w-full text-left rounded-xl px-2 py-1 transition-colors ${activeCategories.has(label) ? 'opacity-100' : 'opacity-35'} hover:bg-gray-50 cursor-pointer`}
            >
                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                <span className="text-xs text-gray-700">{label}</span>
            </button>
        ))}
        <div className="flex items-center gap-2 px-2 py-1">
            <span className="w-3 h-3 rounded-full flex-shrink-0 bg-primary" />
            <span className="text-xs text-gray-700">Lokasiku</span>
        </div>
    </div>
);

export default MapLegend;
