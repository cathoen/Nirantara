import { X, MapPin, Calendar } from 'lucide-react';
import { CATEGORY_COLORS, CATEGORY_ICON } from './data';
import Button from '../../components/ui/Button';

const JobDetailPanel = ({ selected, onClose }) => {
    if (!selected) return null;
    const { place, job } = selected;
    const Icon = CATEGORY_ICON[place.category];

    return (
        <div className="absolute top-3 right-3 z-[1000] bg-white rounded-xl shadow-xl p-5 w-[calc(100%-24px)] sm:w-80 max-h-[95%] overflow-y-auto">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X className="w-4 h-4 cursor-pointer" /></button>
            <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: CATEGORY_COLORS[place.category] + '33' }}>
                    <Icon className="w-6 h-6" style={{ color: CATEGORY_COLORS[place.category] }} />
                </div>
                <div>
                    <p className="font-bold text-gray-900 text-sm sm:text-base leading-tight pr-5">{job.title}</p>
                    <p className="text-xs sm:text-sm text-gray-500 mt-0.5">{place.name}</p>
                </div>
            </div>
            <div className="flex gap-2 mb-3 flex-wrap">
                <span className="text-xs border border-gray-300 rounded-lg px-3 py-1">{job.type}</span>
                <span className="text-xs border border-gray-300 rounded-lg px-3 py-1">{job.place}</span>
            </div>
            <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    <span>Jl. Industri Raya, Bekasi Timur</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                    <Calendar className="w-4 h-4 flex-shrink-0" />
                    <span>20 Oktober 2025 – 3 Maret 2026</span>
                </div>
            </div>
            <div className="mb-4">
                <p className="text-sm sm:text-base font-bold text-gray-800 mb-1">Job Description</p>
                <ul className="text-xs sm:text-sm text-gray-600 space-y-0.5 list-disc list-inside">
                    <li>Mengembangkan dan memelihara aplikasi</li>
                    <li>Berkolaborasi dengan tim produk</li>
                    <li>Menulis kode yang bersih dan terstruktur</li>
                </ul>
            </div>
            <div className="mb-5">
                <p className="text-sm sm:text-base font-bold text-gray-800 mb-1">Requirements</p>
                <ul className="text-xs sm:text-sm text-gray-600 space-y-0.5 list-disc list-inside">
                    <li>Mahasiswa/lulusan D3/S1</li>
                    <li>Menguasai teknologi relevan</li>
                    <li>Komunikatif dan proaktif</li>
                </ul>
            </div>
            <a href={place.to} target="_blank" rel="noopener noreferrer">
                <Button className="w-full text-white bg-primary hover:opacity-90">Lamar Sekarang</Button>
            </a>
        </div>
    );
};

export default JobDetailPanel;
