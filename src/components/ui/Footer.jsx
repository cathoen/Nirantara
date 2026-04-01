import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import InstagramIcon from "../icons/InstagramIcon";
import TiktokIcon from "../icons/TiktokIcon";

const FOOTER_LINKS = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang Kami', to: '/tentang-kami' },
  { label: 'Kontak', to: '/kontak' },
];

const Footer = () => (
  <footer className="bg-primary px-6 sm:px-12 pt-8 pb-6">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 sm:gap-4 mb-6">
      <img src={logo} className="w-28 brightness-0 invert" alt="logo" />
      <div className="flex flex-wrap items-center gap-6 sm:gap-12">
        {FOOTER_LINKS.map(({ label, to }) => (
          <Link
            key={label}
            to={to}
            className="text-white text-sm font-medium hover:text-white/70 transition"
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
    <div className="border-t border-white/20 pt-5 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-6 sm:gap-3">
      <p className="text-white/60 text-sm">
        ©2026 Nirantara. All rights reserved.
      </p>
      <div className="flex items-center gap-3">
        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center transition hover:scale-110 hover:bg-white"
        >
          <InstagramIcon className="text-primary" />
        </a>

        <a
          href="https://tiktok.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center transition hover:scale-110 hover:bg-white"
        >
          <TiktokIcon className="text-primary" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
