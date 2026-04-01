import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return setError("Email wajib diisi");
    if (!emailRegex.test(email)) return setError("Format email tidak valid");
    setSent(true);
  };

  return (
    <AuthLayout
      title="Lupa password?"
      subtitle="Masukkan email akunmu dan kami akan mengirimkan tautan untuk reset password."
      leftText={<>Tenang, kami bantu<br />kamu masuk kembali.</>}
      showSocial={false}
      footerText="Ingat passwordmu?"
      footerLink="/login"
      footerLinkText="Masuk sekarang"
    >
      {sent ? (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3 mb-6">
          Email reset password telah dikirim ke <strong>{email}</strong>. Cek inbox kamu.
        </div>
      ) : (
        <form className="flex flex-col gap-4 mb-6" onSubmit={handleSubmit}>
          <Input
            placeholder="Email"
            type="text"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            error={error}
          />
          <Button type="submit" className="w-full mt-4 text-white bg-primary hover:opacity-90">
            Kirim tautan reset
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
