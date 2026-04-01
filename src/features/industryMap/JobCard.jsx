import { MapPin } from 'lucide-react';
import { CATEGORY_COLORS, CATEGORY_ICON, USER_POS, haversine } from './data';

const JobCard = ({ place, job, isSelected, onClick }) => {
    const Icon = CATEGORY_ICON[place.category];
    return (
        <div
            onClick={onClick}
            className={`bg-white rounded-xl border p-4 cursor-pointer transition-colors ${isSelected ? 'border-primary' : 'border-gray-200 hover:border-gray-300'}`}
        >
            <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: CATEGORY_COLORS[place.category] + '33' }}>
                    <Icon className="w-5 h-5" style={{ color: CATEGORY_COLORS[place.category] }} />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm sm:text-base text-gray-800">{job.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{place.name}</p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <span className="text-xs border border-gray-200 rounded-lg px-2 py-0.5">{job.type}</span>
                        <span className="text-xs border border-gray-200 rounded-lg px-2 py-0.5">{job.place}</span>
                        <span className="flex items-center gap-1 text-xs text-gray-400">
                            <MapPin className="w-3 h-3" />{haversine(USER_POS, [place.lat, place.lng]).toFixed(1)} km
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobCard;
