import { ArrowLeft, Target, Puzzle, Briefcase, DollarSign, GraduationCap } from 'lucide-react';
import BackButton from '../../components/ui/BackButton';

const Section = ({ icon: Icon, title, children }) => (
    <div className="space-y-3">
        <div className="flex items-center gap-2">
            <Icon size={18} className="text-primary flex-shrink-0" />
            <p className="font-bold text-base sm:text-lg text-gray-800">{title}</p>
        </div>
        <hr className="border-gray-200" />
        {children}
    </div>
);

const DetailJurusan = ({ jurusan, onBack }) => (
    <div className="space-y-5">
        <BackButton onClick={onBack} />

        <div>
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-900">{jurusan.name}</h1>
            <p className="text-sm sm:text-base text-gray-700 mt-1 mb-6">{jurusan.desc}</p>
        </div>

        {/* mobile */}
        <div className="bg-white rounded-xl p-5 space-y-6 sm:hidden mt-4">
            {[
                { icon: Target, title: 'Kenapa Cocok', items: jurusan.kenapa },
                { icon: Puzzle, title: 'Skill yang Harus Dikuasai', items: jurusan.skills },
                { icon: Briefcase, title: 'Prospek Karir', items: jurusan.karir },
            ].map(s => (
                <Section key={s.title} icon={s.icon} title={s.title}>
                    <ul className="space-y-1">
                        {s.items.map(i => <li key={i} className="text-sm sm:text-base text-gray-600 flex gap-2"><span>·</span>{i}</li>)}
                    </ul>
                </Section>
            ))}
            <Section icon={DollarSign} title="Range Gaji (Indonesia)">
                <ul className="space-y-1">
                    {jurusan.gaji.map(g => (
                        <li key={g.label} className="text-sm sm:text-base text-gray-600 flex gap-2"><span>·</span>{g.label}: <strong>{g.value}</strong></li>
                    ))}
                </ul>
            </Section>
            <Section icon={GraduationCap} title="Kampus Rekomendasi">
                <ul className="space-y-1">
                    {jurusan.kampus.map(k => <li key={k} className="text-sm sm:text-base text-gray-600 flex gap-2"><span>·</span>{k}</li>)}
                </ul>
            </Section>
        </div>

        {/* desktop */}
        <div className="hidden sm:grid grid-cols-2 gap-4">
            {[
                { icon: Target, title: 'Kenapa Cocok', items: jurusan.kenapa },
                { icon: Puzzle, title: 'Skill yang Harus Dikuasai', items: jurusan.skills },
                { icon: Briefcase, title: 'Prospek Karir', items: jurusan.karir },
                { icon: DollarSign, title: 'Range Gaji (Indonesia)', gaji: jurusan.gaji },
                { icon: GraduationCap, title: 'Kampus Rekomendasi', items: jurusan.kampus, full: true },
            ].map(s => (
                <div key={s.title} className={`bg-white rounded-xl p-5 space-y-3 ${s.full ? 'col-span-2' : ''}`}>
                    <div className="flex items-center gap-2">
                        <s.icon size={18} className="flex-shrink-0" />
                        <p className="font-semibold text-base sm:text-lg text-gray-800">{s.title}</p>
                    </div>
                    <hr className="border-gray-200" />
                    {s.gaji ? (
                        <ul className="space-y-1">
                            {s.gaji.map(g => (
                                <li key={g.label} className="text-base text-gray-600 flex gap-2"><span>·</span>{g.label}: <strong>{g.value}</strong></li>
                            ))}
                        </ul>
                    ) : (
                        <div className="columns-2 gap-4">
                            {s.items.map(i => <p key={i} className="text-sm sm:text-base text-gray-600 break-inside-avoid flex gap-2 mb-1"><span>·</span>{i}</p>)}
                        </div>
                    )}
                </div>
            ))}
        </div>
    </div>
);

export default DetailJurusan;
