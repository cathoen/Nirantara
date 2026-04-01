import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const INITIAL = { nama: '', email: '', subjek: '', pesan: '' };

const ContactSection = () => {
    const [form, setForm] = useState(INITIAL);

    const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success('Pesan berhasil dikirim!');
        setForm(INITIAL);
    };

    return (
        <section id="kontak" className="px-6 sm:px-12 lg:px-24 mb-32">
            <div className="max-w-7xl mx-auto contact-section">
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm flex flex-col lg:flex-row">

                    {/* Info Kontak (Kiri) */}
                    <div className="lg:w-2/5 p-8 sm:p-12 bg-primary relative overflow-hidden">
                        <div className="absolute w-60 h-60 rounded-full border-[55px] border-white/[0.04] -bottom-16 -right-16 pointer-events-none" />
                        <div className="absolute w-24 h-24 rounded-full border-[35px] border-white/[0.04] top-8 right-4 pointer-events-none" />
                        <h2 className="text-2xl sm:text-3xl font-semibold text-white font-nexa mb-2">
                            Punya Pertanyaan?
                        </h2>
                        <p className="text-xs sm:text-sm text-white/70 mb-10 leading-relaxed">
                            Informasi yang diberikan akan kami gunakan untuk menghubungi Anda terkait pertanyaan
                            atau layanan yang Anda butuhkan.
                        </p>
                        <div className="space-y-6 relative z-10">
                            {[
                                { icon: Mail, label: 'Email', text: 'NirantaraEdu@gmail.com' },
                                { icon: MapPin, label: 'Alamat', text: 'Jl. Siwalankerto No. 121-131, Surabaya' },
                                { icon: Phone, label: 'Telepon', text: '+62 896-7117-6555' },
                            ].map(({ icon: Icon, label, text }) => (
                                <div key={label} className="flex items-center gap-4 group cursor-default">
                                    <div className="w-12 h-12 rounded-xl bg-white/[0.07] border border-white/[0.12] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-white/[0.15]">
                                        <Icon className="w-6 h-6 text-white/70 transition-colors duration-300 group-hover:text-white" strokeWidth={1.8} />
                                    </div>
                                    <div>
                                        <p className="text-xs sm:text-sm font-semibold text-white/40 tracking-wide leading-none mb-1">{label}</p>
                                        <p className="text-sm sm:text-base text-white/85">{text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Form (Kanan) */}
                    <div className="lg:w-3/5 p-8 sm:p-12 bg-white">
                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium uppercase tracking-wider text-gray-500 ml-1">Nama Lengkap</label>
                                    <Input type="text" name="nama" placeholder="Masukkan nama..." value={form.nama} onChange={handleChange} required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium uppercase tracking-wider text-gray-500 ml-1">Email</label>
                                    <Input type="email" name="email" placeholder="email@contoh.com" value={form.email} onChange={handleChange} required />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-medium uppercase tracking-wider text-gray-500 ml-1">Subjek</label>
                                <Input type="text" name="subjek" placeholder="Apa yang ingin kamu tanyakan?" value={form.subjek} onChange={handleChange} required />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-medium uppercase tracking-wider text-gray-500 ml-1">Pesan</label>
                                <textarea rows={4} name="pesan" placeholder="Tulis pesanmu di sini..."
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:ring-2 focus:ring-blue-200 focus:border-blue-200 focus:outline-none transition-colors resize-none block"
                                    value={form.pesan} onChange={handleChange} required />
                            </div>
                            <Button type="submit" className="w-full py-2 bg-primary hover:opacity-90 text-white mt-8">
                                Kirim Pesan
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
