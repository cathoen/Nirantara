import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../../assets/images/logo.png';

const NAV_LINKS = [
    { label: 'Beranda', to: '/' },
    { label: 'Tentang Kami', to: '/tentang-kami' },
    { label: 'Kontak', to: '/kontak' },
];

const Navbar = ({ forceBackground = false }) => {
    const navigate = useNavigate();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${forceBackground || scrolled || menuOpen ? 'bg-primary shadow-lg' : ''}`}>
            <div className="h-20 flex items-center justify-between px-5 sm:px-8">
                <Link to="/"><img src={logo} className="w-28 brightness-0 invert" alt="logo" /></Link>

                {/* Desktop */}
                <div className="hidden sm:flex items-center gap-8">
                    {NAV_LINKS.map(({ label, to }) => (
                        <Link key={label} to={to} className="text-white text-sm font-medium hover:text-white/70 transition">{label}</Link>
                    ))}
                    <button onClick={() => navigate('/signup')}
                        className="text-sm text-white border border-white/40 rounded-lg px-5 py-2 hover:bg-white/15 transition cursor-pointer">
                        Daftar →
                    </button>
                </div>

                {/* Hamburger */}
                <button className="sm:hidden flex flex-col gap-1.5 cursor-pointer p-1" onClick={() => setMenuOpen(o => !o)}>
                    <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                    <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                    <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                </button>
            </div>

            {/* Mobile menu */}
            <div className={`sm:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-64 pb-4' : 'max-h-0'}`}>
                <div className="flex flex-col px-6 gap-4">
                    {NAV_LINKS.map(({ label, to }) => (
                        <Link key={label} to={to} className="text-white text-sm font-medium hover:text-white/70 transition" onClick={() => setMenuOpen(false)}>{label}</Link>
                    ))}
                    <button onClick={() => { navigate('/signup'); setMenuOpen(false); }}
                        className="self-start text-sm text-white border border-white/40 rounded-lg px-5 py-2 hover:bg-white/15 transition cursor-pointer">
                        Daftar →
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
