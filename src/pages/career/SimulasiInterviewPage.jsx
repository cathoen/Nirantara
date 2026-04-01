import { useState, useRef, useEffect, Fragment } from 'react';
import { ArrowUp, Settings, ClipboardList, User, MessageCircle, ArrowRight } from 'lucide-react';
import Button from '../../components/ui/Button';
import PageTitle from '../../components/ui/PageTitle';
import ProgressBar from '../../components/ui/ProgressBar';

const BOT_QUESTIONS = [
    'Ceritakan pengalaman ketika kamu bekerja dalam sebuah tim untuk menyelesaikan masalah.',
    'Bagaimana cara kamu menyikapi itu?',
    'Apa yang kamu pelajari dari pengalaman tersebut?',
    'Bagaimana kamu menangani tekanan atau deadline yang ketat?',
    'Ceritakan pencapaian terbesar kamu selama ini.',
];

const STAR_TIPS = [
    { icon: Settings, label: 'Situation', desc: 'Jelaskan situasi yang kamu hadapi' },
    { icon: ClipboardList, label: 'Task', desc: 'Apa yang menjadi tanggung jawabmu' },
    { icon: User, label: 'Action', desc: 'Apa tindakan yang kamu lakukan' },
    { icon: MessageCircle, label: 'Result', desc: 'Apa hasil yang kamu capai' },
];

const SimulasiInterviewPage = () => {
    const [messages, setMessages] = useState([{ from: 'bot', text: BOT_QUESTIONS[0] }]);
    const [input, setInput] = useState('');
    const [questionIndex, setQuestionIndex] = useState(0);
    const [done, setDone] = useState(false);
    const [typing, setTyping] = useState(false);
    const bottomRef = useRef(null);

    useEffect(() => {
        if (messages.length > 1) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, typing]);

    const sendMessage = () => {
        if (!input.trim() || typing) return;
        const userMsg = { from: 'user', text: input.trim() };
        setInput('');
        setMessages(prev => [...prev, userMsg]);

        const nextIndex = questionIndex + 1;
        if (nextIndex >= BOT_QUESTIONS.length) {
            setTyping(true);
            setTimeout(() => {
                setTyping(false);
                setDone(true);
            }, 1200);
        } else {
            setTyping(true);
            setTimeout(() => {
                setTyping(false);
                setMessages(prev => [...prev, { from: 'bot', text: BOT_QUESTIONS[nextIndex] }]);
                setQuestionIndex(nextIndex);
            }, 1200);
        }
    };

    const reset = () => {
        setMessages([{ from: 'bot', text: BOT_QUESTIONS[0] }]);
        setInput('');
        setQuestionIndex(0);
        setDone(false);
        setTyping(false);
    };

    if (done) {
        return (
            <div className="space-y-3">
                <div>
                    <PageTitle title="Hasil Simulasi Interview" />
                    <p className="text-sm sm:text-base text-gray-700 mt-1 mb-6">Hasil berdasarkan analisa AI terhadap tanggapanmu.</p>
                </div>

                <div className="bg-light-blue rounded-xl p-4 sm:p-6 space-y-4">
                    {/* AI feedback */}
                    <div className="bg-white rounded-xl p-5 sm:p-8 space-y-5">
                        <h2 className="text-start text-lg sm:text-2xl font-bold text-gray-800">AI Feedback</h2>
                        <div className="space-y-4">
                            {[{ label: 'Komunikasi', value: 8 }, { label: 'Struktur Jawaban', value: 7 }, { label: 'Kepercayaan Diri', value: 9 }].map(({ label, value }) => (
                                <div key={label} className="flex items-center gap-2 sm:gap-4 ">
                                    <span className="w-28 sm:w-40 text-sm sm:text-base text-gray-700">{label}</span>
                                    <ProgressBar value={value} />
                                    <span className="text-sm sm:text-base font-medium text-gray-700 w-8 text-right">{value}/10</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* tips */}
                    <div className="bg-white rounded-xl p-5 sm:p-8 space-y-6">
                        <h2 className="text-start text-lg sm:text-2xl font-bold text-gray-800">Tips Interview</h2>
                        <div className="flex flex-col sm:flex-row items-start sm:justify-between gap-4 sm:gap-0">
                            {STAR_TIPS.map(({ icon: Icon, label, desc }, i) => (
                                <Fragment key={label}>
                                    <div className="flex flex-col gap-2 flex-1">
                                        <div className="flex items-center gap-2">
                                            <Icon className="w-5 h-5 text-gray-600" />
                                            <span className="font-semibold text-base sm:text-lg text-gray-800">{label}</span>
                                        </div>
                                        <p className="text-sm sm:text-base text-gray-700">{desc}</p>
                                    </div>
                                    {i < STAR_TIPS.length - 1 && (
                                        <div className="flex sm:items-center sm:self-center sm:px-4 pl-1">
                                            <ArrowRight className="w-4 h-4 sm:w-6 sm:h-6 text-secondary flex-shrink-0 rotate-90 sm:rotate-0" />
                                        </div>
                                    )}
                                </Fragment>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Button onClick={reset} className="text-white bg-primary hover:opacity-90 !py-2 !text-xs sm:!text-sm">
                            Coba Lagi
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            <div>
                <PageTitle title="Simulasi Interview" />
                <p className="text-sm sm:text-base text-gray-700 mt-1 mb-6">Latih kemampuan komunikasi dan interview kamu sebelum masuk dunia kerja.</p>
            </div>

            <div className="bg-light-blue rounded-xl p-4 sm:p-6 flex flex-col gap-4">
                {/* chat area */}
                <div className="h-[60vh] lg:h-[50vh] overflow-y-auto space-y-4 pr-1 chat-scrollbar">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[75%] px-4 py-3 rounded-xl text-sm sm:text-base leading-relaxed break-words ${msg.from === 'bot'
                                ? 'bg-primary text-white rounded-tl-sm'
                                : 'bg-secondary text-gray-800 rounded-tr-sm'
                                }`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {typing && (
                        <div className="flex justify-start">
                            <div className="bg-primary px-4 py-3 rounded-xl rounded-tl-sm flex gap-1 items-center">
                                {[0, 1, 2].map(i => (
                                    <span key={i} className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                                ))}
                            </div>
                        </div>
                    )}
                    <div ref={bottomRef} />
                </div>

                {/* input area */}
                <div className="bg-white rounded-xl flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3">
                    <input
                        type="text"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && sendMessage()}
                        placeholder="Tulis jawaban..."
                        className="flex-1 text-xs sm:text-sm md:text-base outline-none text-gray-700 placeholder-gray-400 min-w-0"
                    />
                    <button
                        onClick={sendMessage}
                        disabled={!input.trim() || typing}
                        className="w-8 h-8 sm:w-9 sm:h-9 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 disabled:opacity-40 cursor-pointer transition-opacity"
                    >
                        <ArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-800" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SimulasiInterviewPage;
