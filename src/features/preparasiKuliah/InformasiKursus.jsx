import CourseCard from './CourseCard';
import { COURSES } from './data';

const InformasiKursus = ({ search = '' }) => {
    const filtered = COURSES.filter(c =>
        c.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.length === 0
                ? <p className="col-span-2 text-gray-500 sm:py-8 text-sm sm:text-base">Tidak ada kursus yang tersedia</p>
                : filtered.map(course => <CourseCard key={course.title} {...course} />)
            }
        </div>
    );
};

export default InformasiKursus;
