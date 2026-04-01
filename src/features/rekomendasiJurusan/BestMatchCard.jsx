import { Star } from 'lucide-react';
import Button from '../../components/ui/Button';
import ProgressBar from '../../components/ui/ProgressBar';
import patternCard from '../../assets/images/pattern-card.png';

const BestMatchCard = ({ jurusan, onSelect }) => {
    const Icon = jurusan.icon;
    return (
        <div className="relative rounded-xl overflow-hidden bg-white p-5 sm:p-7 mb-8"
            style={{ backgroundImage: `url(${patternCard})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="relative z-10 space-y-4">
                <span className="inline-flex items-center gap-1.5 bg-[#FFF7DC] text-gray-800 font-medium text-xs sm:text-sm px-3 py-1 rounded-lg">
                    <Star className="w-4 h-4 fill-yellow-400 text-secondary" /> BEST MATCH
                </span>
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: jurusan.iconBg, color: jurusan.iconColor }}>
                        <Icon size={32} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h2 className="text-lg sm:text-2xl font-bold text-gray-800 mb-1">{jurusan.name}</h2>
                        <div className="flex items-center gap-3">
                            <div className="flex-1 sm:flex-none sm:w-64">
                                <ProgressBar value={jurusan.match} max={100} />
                            </div>
                            <span className="text-base sm:text-2xl font-bold text-primary whitespace-nowrap">{jurusan.match}% Cocok</span>
                        </div>
                    </div>
                </div>
                <div className="flex max-sm:flex-col sm:items-center justify-between gap-4">
                    <p className="text-sm sm:text-base text-gray-600">{jurusan.tags.join(' · ')}</p>
                    <Button onClick={onSelect} className="bg-primary text-white hover:opacity-90 max-sm:!w-full !text-base">
                        Eksplor Jurusan
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default BestMatchCard;
