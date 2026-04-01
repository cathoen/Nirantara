import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import CheckboxInput from "../components/ui/Checkbox";
import AuthLayout from "../layouts/AuthLayout";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!values.email) newErrors.email = "Email wajib diisi";
    else if (!emailRegex.test(values.email)) newErrors.email = "Format email tidak valid";
    if (!values.password) newErrors.password = "Password wajib diisi";
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      toast.success("Berhasil masuk!");
      navigate("/career");
    }
  };

  const handleChange = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: "" }));
  };

  return (
    <AuthLayout
      isLogin
      title="Masuk ke akunmu"
      subtitle="Selamat datang kembali! Pilih metode untuk masuk ke akunmu:"
      dividerText="atau masuk menggunakan email"
      footerText="Belum punya akun?"
      footerLink="/signup"
      footerLinkText="Daftar sekarang"
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input placeholder="Email" type="text" value={values.email} onChange={handleChange("email")} error={errors.email} />
        <div className="relative">
          <Input placeholder="Password" type={showPassword ? "text" : "password"} value={values.password} onChange={handleChange("password")} error={errors.password} className="pr-10" />
          <button type="button" onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer">
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        <div className="flex justify-between !text-xs sm:!text-sm !text-light text-gray-700 mt-2">
          <CheckboxInput id="remember-me" label="Ingat saya" />
          <Link to="/forgot-password">Lupa password?</Link>
        </div>
        <Button type="submit" className="w-full my-4 text-white bg-primary hover:opacity-90">Masuk</Button>
      </form>
    </AuthLayout>
  );
}
