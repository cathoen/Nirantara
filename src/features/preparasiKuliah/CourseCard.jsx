import { Star, Clock, User } from 'lucide-react';
import Card from '../../components/ui/Card';

const CourseCard = ({ provider, title, rating, reviews, duration, level, url="https://www.coursera.org/learn/react-basics" }) => (
    <Card
        header={provider}
        title={title}
        buttonText="Daftar"
        onClick={() => window.open(url, "_blank")}
        badges={[
            { icon: Star, text: `${rating} (${reviews.toLocaleString()})`, className: 'text-xs text-gray-500 border-gray-200 py-1 px-3' },
            { icon: Clock, text: duration, className: 'text-xs text-gray-500 border-gray-200 py-1 px-3' },
            { icon: User, text: level, className: 'text-xs text-gray-500 border-gray-200 py-1 px-3' },
        ]}
    />
);

export default CourseCard;
