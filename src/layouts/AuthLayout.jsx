import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import loginImage from "../assets/images/login/bgleft.png";
import logo from "../assets/images/logo.png";
import Button from "../components/ui/Button";
import GoogleIcon from "../components/icons/GoogleIcon";
import LinkedinIcon from "../components/icons/LinkedinIcon";

const AuthLayout = ({ children, title, subtitle, footerText, footerLink, footerLinkText, dividerText, isLogin = false, showSocial = true, leftText }) => {
  const navigate = useNavigate();
  const handleSocialLogin = () => {
    toast.success(isLogin ? "Halo Nirantarian, selamat datang!" : "Akun berhasil dibuat!");
    navigate(isLogin ? '/career' : '/onboarding');
  };
  return (
    <div className="w-screen min-h-screen bg-background">
      <div className="flex min-h-screen">
        <div className="hidden lg:inline-flex relative h-screen">
          <img src={loginImage} alt="Background" className="h-screen w-auto object-cover" />

          <div className="absolute inset-0 flex flex-col justify-between p-20">
            <div>
              <Link to="/"><img src={logo} alt="Logo" className="w-28 mb-16" /></Link>
              <h1 className="font-nexa text-6xl text-white">Halo,</h1>
              <h1 className="font-nexa text-6xl text-secondary">
                Nirantarian!
              </h1>
              <p className="text-white text-xl mt-4">
                {isLogin
                  ? <>Kembali melangkah. Perjalananmu<br />berlanjut di sini.</>
                  : leftText
                  ? leftText
                  : <>Setiap perjalanan dimulai dari<br />keputusan untuk melangkah.</>}
              </p>
            </div>
            <p className="text-primary ml-2">
              ©2026 Nirantara. All rights reserved.
            </p>
          </div>
        </div>

        <div className="flex flex-1 justify-center items-center px-6 sm:px-10 md:px-16 lg:px-24 py-10">
          <div className="w-full max-w-md">
            <div>
              <h1 className="font-semibold text-2xl">{title}</h1>
              <p className="mt-2 mb-6 text-sm md:text-base">{subtitle}</p>
            </div>

            {showSocial && (
              <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button onClick={handleSocialLogin} className="border border-gray-300 bg-white text-black hover:bg-gray-50" icon={GoogleIcon}>
                Google
              </Button>
              <Button onClick={handleSocialLogin} className="border border-gray-300 bg-white hover:bg-gray-50" icon={LinkedinIcon}>
                LinkedIn
              </Button>
            </div>

            <div className="flex items-center py-8 gap-3">
              <div className="flex-1 h-px border border-gray" />
              <p className="text-sm whitespace-nowrap text-light text-gray-700">
                {dividerText}
              </p>
              <div className="flex-1 h-px border border-gray" />
            </div>
              </>
            )}

            {children}

            {footerText && (
              <p className="text-sm">
                {footerText}{" "}
                <Link to={footerLink} className="underline font-semibold text-primary">
                  {footerLinkText}
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
