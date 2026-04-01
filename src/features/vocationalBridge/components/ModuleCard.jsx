import { Clock, Paperclip, Radio } from 'lucide-react';

const STATUS_COLOR = { 'Selesai': 'text-green-600', 'In progress': 'text-yellow-500', 'Belum': 'text-gray-500' };
const STATUS_BG = { 'Selesai': 'bg-green-50', 'In progress': 'bg-yellow-50', 'Belum': 'bg-white' };
const STATUS_DOT = { 'Selesai': 'bg-green-500', 'In progress': 'bg-yellow-500', 'Belum': 'bg-gray-500' };

const ModuleCard = ({ mod, status, onClick }) => (
    <div onClick={onClick}
        className="rounded-xl border border-gray-200 p-5 cursor-pointer hover:border-gray-300 transition-colors space-y-4 bg-white">
        <div>
            <div className="flex items-center gap-2 mb-2">
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${STATUS_DOT[status]}`} />
                <span className="text-xs sm:text-sm text-gray-500">{mod.category}</span>
            </div>
            <p className="font-semibold text-base sm:text-lg text-gray-800">{mod.title}</p>
            <p className="text-sm sm:text-base text-gray-500 mt-1">{mod.desc}</p>
        </div>
        <div className={`flex items-center justify-between gap-4 text-xs sm:text-sm text-gray-500 border-t border-gray-100 pt-3 -mx-5 -mb-5 px-5 pb-5 rounded-b-xl ${STATUS_BG[status]}`}>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{mod.duration}</span>
            <span className="flex items-center gap-1"><Paperclip className="w-4 h-4" />{mod.kuis} Kuis</span>
            <span className={`flex items-center gap-1 ${STATUS_COLOR[status]}`}><Radio className="w-4 h-4" />{status}</span>
        </div>
    </div>
);

export default ModuleCard;
