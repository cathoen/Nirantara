import { ArrowRight } from 'lucide-react';
import IconBox from './IconBox';

const JurusanCard = ({ jurusan, onSelect }) => (
    <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
        <div className="flex items-center gap-3">
            <IconBox jurusan={jurusan} />
            <div className="flex-1 min-w-0">
                <p className="font-bold text-base sm:text-lg text-gray-800">{jurusan.name}</p>
            </div>
            <span className="text-2xl font-bold text-gray-800 flex-shrink-0">{jurusan.match}%</span>
        </div>
        <p className="text-sm sm:text-base text-gray-500">{jurusan.tags.join(' · ')}</p>
        <hr className="border-gray-100" />
        <button onClick={onSelect}
            className="flex items-center gap-1 text-xs sm:text-sm text-gray-500 hover:text-gray-700 cursor-pointer w-full justify-center">
            Lihat Detail <ArrowRight className="w-3.5 h-3.5" />
        </button>
    </div>
);

export default JurusanCard;
