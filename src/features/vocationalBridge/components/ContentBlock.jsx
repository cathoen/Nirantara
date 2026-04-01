import { Lightbulb, MessageSquare, AlertTriangle, BookOpen } from 'lucide-react';
import QuizBlock from './QuizBlock';

const BLOCK_STYLES = {
    tip: { bg: 'bg-amber-50 border-amber-200', icon: <Lightbulb className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />, label: 'Tips', labelColor: 'text-amber-600' },
    warning: { bg: 'bg-red-50 border-red-200', icon: <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />, label: 'Perhatian', labelColor: 'text-red-600' },
    dialog: { bg: 'bg-blue-50 border-blue-200', icon: <MessageSquare className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />, label: 'Contoh Dialog', labelColor: 'text-blue-600' },
    example: { bg: 'bg-green-50 border-green-200', icon: <BookOpen className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />, label: 'Contoh', labelColor: 'text-green-700' },
};

const ContentBlock = ({ block, onQuizComplete, lessonId }) => {
    if (typeof block === 'string') {
        return <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{block}</p>;
    }
    if (block.type === 'quiz') {
        return <QuizBlock questions={block.questions} onComplete={onQuizComplete} lessonId={lessonId} />;
    }
    if (block.type === 'steps') {
        return (
            <div className="space-y-3">
                {block.label && <p className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wide">{block.label}</p>}
                {block.items.map((step, i) => (
                    <div key={i} className="flex gap-3 items-start">
                        <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex-shrink-0 flex items-center justify-center mt-0.5">{i + 1}</span>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed pt-0.5">{step}</p>
                    </div>
                ))}
            </div>
        );
    }
    if (block.type === 'highlight') {
        return (
            <div className="rounded-xl border-l-4 border-[#1F3A6F] bg-[#f0f4ff] px-5 py-4">
                {block.label && <p className="text-xs sm:text-sm font-bold text-[#1F3A6F] uppercase tracking-widest mb-2">{block.label}</p>}
                <p className="text-sm sm:text-base text-[#1F3A6F] font-medium leading-relaxed">{block.text}</p>
            </div>
        );
    }
    if (block.type === 'matrix') {
        return (
            <div className="space-y-2">
                {block.label && <p className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wide">{block.label}</p>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {block.items.map((item, i) => (
                        <div key={i} className={`rounded-xl p-4 border ${item.color || 'bg-gray-50 border-gray-200'}`}>
                            <p className="text-xs sm:text-sm font-bold uppercase tracking-wide mb-1" style={{ color: item.labelColor }}>{item.quadrant}</p>
                            <p className="sm:text-base text-gray-700 font-medium">{item.action}</p>
                            {item.desc && <p className="text-xs text-gray-500 mt-1">{item.desc}</p>}
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    const style = BLOCK_STYLES[block.type];
    if (style) {
        return (
            <div className={`rounded-xl border px-5 py-4 ${style.bg}`}>
                <div className="flex items-center gap-2 mb-2">
                    {style.icon}
                    <p className={`text-xs sm:text-sm font-bold uppercase tracking-widest ${style.labelColor}`}>{block.label || style.label}</p>
                </div>
                {Array.isArray(block.text)
                    ? block.text.map((t, i) => <p key={i} className="text-sm sm:text-base text-gray-700 leading-relaxed mb-1">{t}</p>)
                    : <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{block.text}</p>}
            </div>
        );
    }
    return null;
};

export default ContentBlock;
