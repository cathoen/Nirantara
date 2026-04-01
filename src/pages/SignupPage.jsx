import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import AuthLayout from "../layouts/AuthLayout";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignupPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!values.firstName) newErrors.firstName = "Nama Depan wajib diisi";
    if (!values.lastName) newErrors.lastName = "Nama Belakang wajib diisi";
    if (!values.email) newErrors.email = "Email wajib diisi";
    else if (!emailRegex.test(values.email)) newErrors.email = "Format email tidak valid";
    if (!values.password) newErrors.password = "Password wajib diisi";
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      toast.success("Akun berhasil dibuat!");
      navigate("/onboarding");
    }
  };

  const handleChange = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: "" }));
  };

  return (
    <AuthLayout
      title="Daftar akun"
      subtitle="Masukkan informasi akun Anda untuk mendaftar."
      dividerText="atau daftar menggunakan email"
      footerText="Sudah punya akun?"
      footerLink="/login"
      footerLinkText="Masuk sekarang"
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="flex gap-x-4">
          <div className="w-1/2">
            <Input placeholder="Nama Depan" value={values.firstName} onChange={handleChange("firstName")} error={errors.firstName} />
          </div>
          <div className="w-1/2">
            <Input placeholder="Nama Belakang" value={values.lastName} onChange={handleChange("lastName")} error={errors.lastName} />
          </div>
        </div>
        <Input placeholder="Email" type="text" value={values.email} onChange={handleChange("email")} error={errors.email} />
        <div className="relative">
          <Input placeholder="Password" type={showPassword ? "text" : "password"} value={values.password} onChange={handleChange("password")} error={errors.password} className="pr-10" />
          <button type="button" onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer">
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        <Button type="submit" className="w-full mb-4 mt-8 text-white bg-primary hover:opacity-90">Daftar</Button>
      </form>
    </AuthLayout>
  );
}
