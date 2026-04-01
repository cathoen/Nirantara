import { useState, useEffect } from 'react';
import { ChevronRight, Check } from 'lucide-react';
import LessonDetail from './LessonDetail';

const LessonList = ({ mod, progress, onProgressChange, onBack }) => {
    const [activeLesson, setActiveLesson] = useState(null);
    useEffect(() => { window.scrollTo(0, 0); }, [activeLesson]);

    const modProgress = progress[mod.id] || {};
    const doneCount = mod.lessons.filter(l => modProgress[l.id]).length;

    const handleMarkDone = (lessonId) => {
        const updated = { ...progress, [mod.id]: { ...modProgress, [lessonId]: true } };
        localStorage.setItem('vokasi-lessons', JSON.stringify(updated));
        onProgressChange(updated);
    };

    if (activeLesson) return (
        <LessonDetail
            lesson={activeLesson}
            mod={mod}
            modProgress={modProgress}
            onMarkDone={handleMarkDone}
            onBackToLesson={setActiveLesson}
            onBackToCatalog={onBack}
        />
    );

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                <button onClick={onBack} className="hover:text-gray-700 cursor-pointer !text-start">Catalog</button>
                <ChevronRight className="w-4 h-4" />
                <span className="font-semibold text-gray-800 !text-start">{mod.title}</span>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-gray-100">
                    <p className="font-bold text-base sm:text-lg text-gray-800">Pelajaran dalam modul ini</p>
                    <span className="text-xs sm:text-sm text-gray-500 text-end"><strong>{doneCount}</strong> / {mod.lessons.length} selesai</span>
                </div>
                {mod.lessons.map((lesson, index) => {
                    const isDone = modProgress[lesson.id] || false;
                    const isCurrent = !isDone && mod.lessons.find(l => !modProgress[l.id])?.id === lesson.id;
                    const isLocked = index > 0 && !modProgress[mod.lessons[index - 1].id];
                    return (
                        <div key={lesson.id}
                            onClick={() => !isLocked && setActiveLesson(lesson)}
                            className={`flex items-center gap-4 px-5 py-4 border-b border-gray-100 last:border-0 transition-colors ${isLocked ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:bg-gray-50'} ${isCurrent ? 'bg-yellow-50 border-l-4 border-l-[#FFD64D]' : ''}`}>
                            <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-base sm:text-lg ${isDone ? 'bg-primary text-white' : isCurrent ? 'bg-[#FFD64D] text-gray-800' : 'bg-gray-100 text-gray-500'}`}>
                                {isDone ? <Check className="w-4 h-4" /> : lesson.id}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm sm:text-base font-medium text-gray-800">{lesson.title}</p>
                                <p className="text-xs sm:text-sm text-gray-400">{lesson.type} · {lesson.duration} menit</p>
                            </div>
                            <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 flex-shrink-0" />
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default LessonList;
