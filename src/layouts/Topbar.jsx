import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { User } from 'lucide-react';
import logo from '../assets/images/logo-color.png';

const Topbar = ({ onMenuClick }) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isCareer = pathname.startsWith('/career');
    const isEducational = pathname.startsWith('/educational');

    const isTrekPath = isCareer || isEducational;
    if (isTrekPath) sessionStorage.setItem('lastTrek', isCareer ? 'career' : 'educational');
    const lastTrek = sessionStorage.getItem('lastTrek') || 'educational';
    const activeIsCareer = lastTrek === 'career';

    return (
        <header className={`fixed top-0 left-0 right-0 h-20 z-30 transition-all duration-300 ${scrolled ? 'bg-background backdrop-blur-md shadow-sm' : ''} lg:pl-64`}>
            <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onMenuClick}
                        className="lg:hidden hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                        aria-label="Toggle menu"
                    >
                        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>

                    {/* Tabs */}
                    <div className="hidden lg:grid grid-cols-2 items-center bg-tabs rounded-lg p-1 tabs-container relative min-w-max w-[260px]">
                        <div
                                className="absolute top-1.5 bottom-1.5 rounded-lg bg-white transition-all duration-300"
                                style={{
                                    left: activeIsCareer ? '7px' : '50%',
                                    width: 'calc(50% - 7px)'
                                }}
                        />

                        <button
                            onClick={() => navigate('/career')}
                            className={`flex items-center justify-center py-2 px-4 rounded-lg cursor-pointer text-sm z-10
                            ${activeIsCareer ? 'text-black' : 'text-gray-700 hover:text-gray-900'}`}
                        >
                            Trek Karir
                        </button>

                        <button
                            onClick={() => navigate('/educational')}
                            className={`flex items-center justify-center py-2 px-4 rounded-lg cursor-pointer text-sm z-10
                            ${!activeIsCareer ? 'text-black' : 'text-gray-700 hover:text-gray-900'}`}
                        >
                            Trek Edukasi
                        </button>
                    </div>
                </div>

                {/* User Profile */}
                <Link to="/profile">
                <button className="flex items-center gap-3 rounded-lg transition-colors cursor-pointer">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <User className="text-white h-5 w-5" strokeWidth="2"></User>
                    </div>
                    <span className="hidden md:block text-sm font-medium text-black">Budi Setiawan</span>
                    {/* <ChevronDown className="hidden md:block w-4 h-4 text-gray-600" /> */}
                </button>
                </Link>
            </div>
        </header>
    );
};

export default Topbar;
