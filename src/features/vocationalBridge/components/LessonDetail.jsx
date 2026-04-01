import { Clock, ChevronRight, Check } from 'lucide-react';
import Button from '../../../components/ui/Button';
import ContentBlock from './ContentBlock';

const LessonDetail = ({ lesson, mod, modProgress, onMarkDone, onBackToLesson, onBackToCatalog }) => {
    const isDone = modProgress[lesson.id] || false;
    const hasQuiz = lesson.content.some(block => typeof block === 'object' && block.type === 'quiz');
    const uniqueLessonId = `${mod.id}-${lesson.id}`;

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                <button onClick={onBackToCatalog} className="hover:text-gray-700 cursor-pointer !text-start">Catalog</button>
                <ChevronRight className="w-4 h-4" />
                <button onClick={() => onBackToLesson(null)} className="hover:text-gray-700 cursor-pointer !text-start">{mod.title}</button>
                <ChevronRight className="w-4 h-4" />
                <span className="font-semibold text-gray-800">{lesson.title}</span>
            </div>
            <div className="bg-white rounded-xl p-6 sm:p-8 min-h-96 space-y-5">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="px-2.5 py-1 rounded-full bg-gray-100 font-medium">{lesson.type}</span>
                    <span>·</span>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{lesson.duration} menit</span>
                </div>
                <h2 className="text-xl font-bold text-gray-800">{lesson.title}</h2>
                <div className="space-y-4">
                    {lesson.content.map((block, i) => (
                        <ContentBlock key={i} block={block} onQuizComplete={() => onMarkDone(lesson.id)} lessonId={uniqueLessonId} />
                    ))}
                </div>
                {!hasQuiz && (
                    <Button
                        onClick={() => onMarkDone(lesson.id)}
                        disabled={isDone}
                        icon={Check}
                        className={`mt-8 !py-2 !text-xs sm:!text-sm ${isDone ? 'bg-green-100 text-green-600 cursor-default' : 'bg-primary text-white'}`}
                    >
                        {isDone ? 'Sudah Selesai' : 'Tandai Selesai'}
                    </Button>
                )}
            </div>
        </div>
    );
};

export default LessonDetail;
