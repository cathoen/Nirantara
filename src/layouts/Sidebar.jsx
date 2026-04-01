import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MENU_ITEMS } from '../utils/menu';
import { LogOut, ChevronLeft } from 'lucide-react';
import logo from '../assets/images/logo.png';

const Sidebar = ({ isOpen, onClose }) => {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const navRef = useRef(null);
    const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0, opacity: 0 });

    const isTrekPath = pathname.startsWith('/career') || pathname.startsWith('/educational');
    if (isTrekPath) sessionStorage.setItem('lastTrek', pathname.startsWith('/career') ? 'career' : 'educational');
    const lastTrek = sessionStorage.getItem('lastTrek') || 'educational';

    const menuItems = MENU_ITEMS[lastTrek] || [];
    const isCareer = lastTrek === 'career';

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024 && isOpen) onClose();
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isOpen, onClose]);

    useEffect(() => {
        if (!navRef.current) return;

        const activeLink = navRef.current.querySelector('[data-active="true"]');
        if (activeLink) {
            const navRect = navRef.current.getBoundingClientRect();
            const linkRect = activeLink.getBoundingClientRect();
            setIndicatorStyle({
                top: linkRect.top - navRect.top + navRef.current.scrollTop,
                height: linkRect.height,
                opacity: 1,
            });
        } else {
            setIndicatorStyle({ top: 0, height: 0, opacity: 0 });
        }
    }, [pathname, menuItems]);

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/10 z-40 lg:hidden cursor-pointer"
                    onClick={onClose}
                />
            )}

            <aside className={`
                fixed bottom-0 left-0 w-64 z-50 bg-primary text-white
                transition-transform duration-300 ease-in-out max-lg:shadow-xl
                ${isOpen ? 'top-0 translate-x-0' : 'top-0 -translate-x-full lg:translate-x-0'}
            `}>
                <div className="h-full flex flex-col">
                    {/* Close button - mobile only */}
                    {isOpen && (
                        <button
                            onClick={onClose}
                            className="lg:hidden absolute top-6 right-[-12px] p-1 bg-secondary rounded-full z-50"
                            aria-label="Close menu"
                        >
                            <ChevronLeft className="w-5 h-5 text-black" />
                        </button>
                    )}

                    {/* Logo */}
                    <div className="px-2 h-20">
                        <div className="flex items-center gap-2 px-3 h-full">
                            <Link to="/"><img src={logo} alt="Logo" className="w-28 sm:ml-3" /></Link>
                        </div>
                        <div className="h-px bg-white/50 mx-3"></div>
                    </div>

                    {/* Trek Switch - Mobile Only */}
                    <div className="lg:hidden px-4 pt-8 pb-3">
                        <div className="flex items-center gap-2 bg-white/10 rounded-lg p-1">
                            <button
                                onClick={() => navigate('/career')}
                                className={`flex-1 px-3 py-2 rounded-lg transition-all text-sm font-medium ${
                                    isCareer
                                        ? 'bg-white/20 text-white'
                                        : 'text-white/70 hover:text-white/90'
                                }`}
                            >
                                Karir
                            </button>
                            <button
                                onClick={() => navigate('/educational')}
                                className={`flex-1 px-3 py-2 rounded-lg transition-all text-sm font-medium ${
                                    !isCareer
                                        ? 'bg-white/20 text-white'
                                        : 'text-white/70 hover:text-white/90'
                                }`}
                            >
                                Edukasi
                            </button>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav ref={navRef} className="flex-1 overflow-y-auto px-4 py-6 space-y-4 relative">
                        {/* Sliding background */}
                        <div
                            className="absolute left-4 right-4 rounded-lg bg-secondary-10 pointer-events-none"
                            style={{
                                top: indicatorStyle.top,
                                height: indicatorStyle.height,
                                opacity: indicatorStyle.opacity,
                                transition: 'top 0.35s cubic-bezier(0.4, 0, 0.2, 1), height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease',
                            }}
                        />

                        {/* Sliding yellow left bar */}
                        <div
                            className="absolute left-4 w-1.5 rounded-r bg-secondary pointer-events-none"
                            style={{
                                top: indicatorStyle.top + (indicatorStyle.height / 2) - 16,
                                height: 32,
                                opacity: indicatorStyle.opacity,
                                transition: 'top 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease',
                            }}
                        />

                        {menuItems.map((item) => {
                            const isActive = pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    data-active={isActive}
                                    onClick={onClose}
                                    className={`
                                        block px-4 py-2.5 rounded-lg transition-colors relative cursor-pointer z-10
                                        ${isActive ? 'text-white font-medium' : 'text-white/70 hover:text-white/90'}
                                    `}
                                >
                                    <span className="text-sm">{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Logout */}
                    <div className="px-2 py-6 pb-8">
                        <div className="h-px bg-white/50 mb-4 mx-3"></div>
                        <button
                            onClick={() => navigate('/landing')}
                            className="flex items-center gap-3 px-3 py-2.5 text-white/70 hover:text-white transition-colors w-full cursor-pointer text-sm"
                        >
                            <LogOut className="w-4 h-4" />
                            <span>Log Out</span>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
