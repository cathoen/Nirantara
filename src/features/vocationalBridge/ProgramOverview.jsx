import { BookOpen, Clock, MessageSquare, ClipboardList, ShieldCheck, Monitor } from 'lucide-react';

const ICON_MAP = { MessageSquare, ClipboardList, ShieldCheck, Monitor };
import { LEARN_ITEMS } from './data';
import Button from '../../components/ui/Button';
import patternCard from '../../assets/images/pattern-card.png';

const ProgramOverview = ({ onMulai }) => (
    <div className="space-y-6">
        <div className="relative rounded-xl overflow-hidden bg-white p-5 sm:p-7"
            style={{ backgroundImage: `url(${patternCard})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="relative z-10 flex flex-col gap-6">
                <div className="flex-1 space-y-2">
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Program Overview</h2>
                    <p className="text-sm sm:text-base text-gray-600">
                        Modul kebutuhan industri untuk membekali kamu menghadapi dunia kerja nyata.
                        Materi berbasis data mitra DUDI Kemdikbud yang telah disesuaikan dengan bidang keahlian masing-masing.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
                        <p className="text-sm sm:text-base text-gray-700 flex items-center gap-2">
                            <BookOpen size={16} />
                            <strong>12</strong> Modul tersedia saat ini
                        </p>
                        <p className="text-sm sm:text-base text-gray-700 flex items-center gap-2">
                            <Clock size={16} />
                            <strong>~45</strong> Menit per modul
                        </p>
                    </div>
                    <Button onClick={onMulai} className="bg-primary text-white hover:opacity-90 whitespace-nowrap w-full sm:w-auto !text-sm !py-2">
                        Mulai Program
                    </Button>
                </div>
            </div>
        </div>

        {/* apa yang dipelajari */}
        <div className="space-y-3">
            <h2 className="font-semibold text-lg sm:text-xl text-gray-800">Apa yang akan kamu pelajari?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {LEARN_ITEMS.map(item => {
                    const Icon = ICON_MAP[item.icon];
                    return (
                    <div key={item.title} className="bg-white rounded-xl p-5 flex gap-4">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 flex-shrink-0 mt-0.5 flex items-center justify-center">
                            {Icon && <Icon className="w-5 h-5 text-primary" />}
                        </div>
                        <div>
                            <p className="font-medium text-base sm:text-lg text-gray-800 mb-1">{item.title}</p>
                            <p className="text-sm sm:text-base text-gray-500">{item.desc}</p>
                        </div>
                    </div>
                    );
                })}
            </div>
        </div>
    </div>
);

export default ProgramOverview;
