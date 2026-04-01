import { User, Eye, EyeOff, Pencil, Search, Briefcase, FileText } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import toast from 'react-hot-toast';
import Button from "../components/ui/Button";
import Dropdown from "../components/ui/Dropdown";
import ProgressBar from "../components/ui/ProgressBar";
import Input from "../components/ui/Input";

const FIELD = ({ label, children }) => (
    <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</label>
        {children}
    </div>
);

export default function ProfilePage() {
    const [showPassword, setShowPassword] = useState(false);
    const [form, setForm] = useState({
        name: "Budi Setiawan",
        phone_number: "08123456789",
        location: "Surabaya",
        education: "SMK",
        goal: "Karir",
        email: "budisetiawan@ui.ac.id",
        password: "budisetiawan123",
    });

    const handleSave = () => {
        toast.success('Perubahan berhasil disimpan');
    };

    const handleProfilePictureClick = () => {
        toast.success('Berhasil mengubah foto profil');
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="flex flex-col lg:flex-row gap-6">

            {/* Progress Card */}
            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-sm lg:w-72 flex flex-col justify-between">
                <div className="space-y-6">
                    <p className="font-semibold text-gray-900 text-lg">Progres Kesiapan</p>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-700">
                            <span>Kesiapan Pendidikan</span>
                            <span className="font-bold text-primary">33%</span>
                        </div>
                        <ProgressBar value={33} max={100} />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-700">
                            <span>Kesiapan Karier</span>
                            <span className="font-bold text-primary">80%</span>
                        </div>
                        <ProgressBar value={80} max={100} />
                    </div>

                    <div className="pt-6 border-t border-gray-100 space-y-3">
                        <p className="font-semibold text-gray-900 text-base">Tipe Kepribadian</p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-sm text-gray-700 bg-blue-50 px-3 py-2 rounded-lg">
                                <Search className="h-4 w-4 text-primary" />
                                <span className="font-medium">Investigative</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-700 bg-blue-50 px-3 py-2 rounded-lg">
                                <Briefcase className="h-4 w-4 text-primary" />
                                <span className="font-medium">Enterprising</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-700 bg-blue-50 px-3 py-2 rounded-lg">
                                <FileText className="h-4 w-4 text-primary" />
                                <span className="font-medium">Conventional</span>
                            </div>
                        </div>
                    </div>
                </div>

                <Link to="/onboarding/riasec">
                    <Button className="mt-8 bg-primary text-white !py-2.5 w-full !text-xs sm:!text-sm">Tes Ulang RIASEC</Button>
                </Link>
            </div>

            {/* Form */}
            <div className="flex-1 bg-white rounded-xl p-6 sm:p-8 shadow-sm flex flex-col">
                <div className="flex items-center gap-6 mb-6">
                    <div className="relative">
                        <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
                            <User className="text-white h-10 w-10" strokeWidth="1.5" />
                        </div>
                        <button onClick={handleProfilePictureClick} className="w-7 h-7 bg-secondary rounded-full absolute bottom-0 right-0 flex items-center justify-center shadow hover:bg-yellow-400 transition-colors cursor-pointer">
                            <Pencil className="h-3.5 w-3.5" strokeWidth="2.5" />
                        </button>
                    </div>
                    <div>
                        <h2 className="font-semibold text-gray-900 text-lg sm:text-xl">Edit Profil</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Perbarui informasi profil kamu</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FIELD label="Nama Lengkap">
                        <Input name="name" type="text" value={form.name} onChange={handleChange} placeholder="Masukkan Nama Lengkap" />
                    </FIELD>

                    <FIELD label="Email">
                        <Input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Masukkan Alamat Email" />
                    </FIELD>

                    <FIELD label="No. Telepon">
                        <Input name="phone_number" type="tel" value={form.phone_number} onChange={handleChange} placeholder="Masukkan No. Telepon" />
                    </FIELD>

                    <FIELD label="Alamat">
                        <Input name="location" type="text" value={form.location} onChange={handleChange} placeholder="Masukkan Alamat" />
                    </FIELD>

                    <FIELD label="Pendidikan Terakhir">
                        <Dropdown
                            value={form.education}
                            options={['SMA', 'SMK', 'S1', 'S2']}
                            onChange={val => setForm(prev => ({ ...prev, education: val }))}
                        />
                    </FIELD>

                    <FIELD label="Tujuan">
                        <Dropdown
                            value={form.goal}
                            options={['Karir', 'Edukasi']}
                            onChange={val => setForm(prev => ({ ...prev, goal: val }))}
                        />
                    </FIELD>

                    <FIELD label="Kata Sandi">
                        <div className="relative">
                            <Input name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} placeholder="Masukkan Kata Sandi" className="pr-10" />
                            <button type="button" onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer">
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </FIELD>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100 flex justify-end">
                    <Button onClick={handleSave} className="bg-primary text-white px-10 !py-2.5 max-sm:w-full !text-xs sm:!text-sm">Simpan Perubahan</Button>
                </div>
            </div>
        </div>
    );
}
