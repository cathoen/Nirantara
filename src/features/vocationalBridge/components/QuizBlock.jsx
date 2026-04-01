import { useState } from 'react';
import { Check, Trophy, ThumbsUp, Zap } from 'lucide-react';
import Button from '../../../components/ui/Button';

const loadQuizResults = () => {
    try { return JSON.parse(localStorage.getItem('vokasi-quiz-results')) || {}; }
    catch { return {}; }
};

const saveQuizResult = (lessonId, data) => {
    const results = loadQuizResults();
    results[lessonId] = data;
    localStorage.setItem('vokasi-quiz-results', JSON.stringify(results));
};

const QuizBlock = ({ questions, onComplete, lessonId }) => {
    const savedResult = loadQuizResults()[lessonId];
    const [answers, setAnswers] = useState(savedResult?.answers || {});
    const [submitted, setSubmitted] = useState(savedResult?.submitted || false);

    const handleAnswer = (qIndex, optIndex) => {
        if (!submitted) setAnswers({ ...answers, [qIndex]: optIndex });
    };

    const handleSubmit = () => {
        if (Object.keys(answers).length === questions.length) {
            setSubmitted(true);
            saveQuizResult(lessonId, { answers, submitted: true, timestamp: Date.now() });
            if (onComplete) onComplete();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleRetry = () => {
        setAnswers({});
        setSubmitted(false);
        saveQuizResult(lessonId, { answers: {}, submitted: false });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const score = submitted ? questions.filter((q, i) => answers[i] === q.correct).length : 0;
    const percentage = (score / questions.length) * 100;
    
    const getScoreIcon = () => {
        if (score === questions.length) return <Trophy className="w-6 h-6 text-yellow-500" />;
        if (percentage >= 70) return <ThumbsUp className="w-6 h-6 text-blue-500" />;
        return <Zap className="w-6 h-6 text-orange-500" />;
    };

    return (
        <div className="space-y-8">
            {submitted && (
                <div className="bg-gray-50 rounded-xl p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white">
                                {getScoreIcon()}
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-wide text-gray-500 mb-0.5">Skor Kamu</p>
                                <p className="text-2xl font-bold text-gray-800">{score}<span className="text-base text-gray-500">/{questions.length}</span></p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-3">
                            <p className="text-sm font-medium text-gray-600">
                                {score === questions.length ? '🎉 Sempurna!' : percentage >= 70 ? 'Bagus!' : 'Terus belajar!'}
                            </p>
                            <Button
                                onClick={handleRetry}
                                className="!py-2 !px-4 !text-sm bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                            >
                                Coba Lagi
                            </Button>
                        </div>
                    </div>
                </div>
            )}
            {questions.map((q, qIndex) => {
                const userAnswer = answers[qIndex];
                const isCorrect = userAnswer === q.correct;
                return (
                    <div key={qIndex} className="space-y-4">
                        <div className="flex items-start gap-3">
                            <span className="w-8 h-8 rounded-full bg-blue-50 text-primary text-xs sm:text-sm font-bold flex-shrink-0 flex items-center justify-center mt-0.5">{qIndex + 1}</span>
                            <p className="font-semibold text-sm sm:text-base text-gray-800 pt-1">{q.question}</p>
                        </div>
                        <div className="space-y-3 pl-11">
                            {q.options.map((opt, optIndex) => {
                                const isSelected = userAnswer === optIndex;
                                const isCorrectAnswer = q.correct === optIndex;
                                const optionLabel = String.fromCharCode(65 + optIndex);
                                
                                let borderClass = 'border-gray-200';
                                let bgClass = 'bg-white';
                                let checkBg = 'border-2 border-gray-300';
                                
                                if (submitted) {
                                    if (isCorrectAnswer) {
                                        borderClass = 'border-green-400';
                                        bgClass = 'bg-green-50';
                                        checkBg = 'bg-green-500';
                                    } else if (isSelected && !isCorrect) {
                                        borderClass = 'border-red-400';
                                        bgClass = 'bg-red-50';
                                        checkBg = 'bg-red-500';
                                    }
                                } else if (isSelected) {
                                    borderClass = 'border-primary';
                                    bgClass = 'bg-[#F3F6FB]';
                                    checkBg = 'bg-primary';
                                }
                                
                                return (
                                    <div
                                        key={optIndex}
                                        onClick={() => handleAnswer(qIndex, optIndex)}
                                        className={`relative flex items-center gap-3 px-5 py-4 rounded-xl border-2 transition-all ${borderClass} ${bgClass} ${submitted ? 'cursor-default' : 'cursor-pointer hover:border-primary'}`}
                                    >
                                        <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold ${checkBg}`}>
                                            {(submitted && isCorrectAnswer) || (isSelected && !submitted) ? <Check className="w-4 h-4" /> : optionLabel}
                                        </div>
                                        <span className="text-sm sm:text-base text-gray-700 flex-1">{opt}</span>
                                    </div>
                                );
                            })}
                        </div>
                        {submitted && q.explanation && (
                            <div className="ml-11 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg px-5 py-4">
                                <p className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-1">Penjelasan</p>
                                <p className="text-sm text-gray-700 leading-relaxed">{q.explanation}</p>
                            </div>
                        )}
                    </div>
                );
            })}
            {!submitted && (
                <Button
                    onClick={handleSubmit}
                    disabled={Object.keys(answers).length !== questions.length}
                    className="bg-primary text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Submit Jawaban
                </Button>
            )}
        </div>
    );
};

export default QuizBlock;
