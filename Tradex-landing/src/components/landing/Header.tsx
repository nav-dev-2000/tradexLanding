import { useState, useEffect } from 'react';
// import { GavexLogo } from './GavexLogo';
import { navLinks } from '../../data/mock';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// const GAVEX_URL = 'https://gavexterminal.com';

export const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
            style={{
                background: scrolled ? 'rgba(17, 17, 19, 0.85)' : 'transparent',
                backdropFilter: scrolled ? 'blur(20px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
            }}
        >
            <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[72px]">
                {/* Logo */}
                <a href="#" className="flex items-center gap-3 group">
                    {/* <GavexLogo size={32} /> */}
                    <span
                        className="text-xl font-bold tracking-tight text-white group-hover:opacity-80 transition-opacity"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                        TradeX
                    </span>
                </a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-sm font-medium transition-colors duration-200"
                            style={{ color: 'rgb(161, 161, 170)' }}
                            onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = '#A855F7')}
                            onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = 'rgb(161, 161, 170)')}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Desktop CTAs */}
                <div className="hidden md:flex items-center gap-3">
                    <a
                        href="#"
                        className="text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200"
                        style={{ color: 'rgb(218, 218, 218)' }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = '#fff';
                            e.currentTarget.style.background = 'rgb(38, 40, 42)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = 'rgb(218, 218, 218)';
                            e.currentTarget.style.background = 'transparent';
                        }}
                    >
                        Log In
                    </a>
                    <a
                        href="#"
                        className="text-sm font-semibold px-6 py-2.5 rounded-xl transition-all duration-200"
                        style={{
                            background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
                            color: '#fff',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-1px)';
                            e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        Get Started Free
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 rounded-lg"
                    style={{ color: 'rgb(218, 218, 218)' }}
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden overflow-hidden"
                        style={{ background: 'rgba(17, 17, 19, 0.98)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                    >
                        <div className="px-6 py-6 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="text-base font-medium py-2"
                                    style={{ color: 'rgb(218, 218, 218)' }}
                                    onClick={() => setMobileOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <div className="flex flex-col gap-3 mt-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                                <a href="#" className="text-base font-medium py-2" style={{ color: 'rgb(218, 218, 218)' }}>Log In</a>
                                <a
                                    href="#"
                                    className="text-base font-semibold py-3 px-6 rounded-xl text-center"
                                    style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)', color: '#fff' }}
                                >
                                    Get Started Free
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};
