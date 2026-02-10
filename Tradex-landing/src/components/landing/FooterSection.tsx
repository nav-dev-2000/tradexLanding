import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
// import { GavexLogo } from './GavexLogo';
import { footerLinks } from '../../data/mock';
import { ArrowRight } from 'lucide-react';

// const GAVEX_URL = 'https://gavexterminal.com';

export const CTASection = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section className="py-16 md:py-20 relative" style={{ background: 'rgb(17, 17, 19)' }}>
            <div className="max-w-[1200px] mx-auto px-6">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="relative rounded-3xl p-12 md:p-20 text-center overflow-hidden"
                    style={{
                        background: 'rgb(26, 28, 30)',
                        border: '1px solid rgba(255,255,255,0.06)',
                    }}
                >
                    {/* Background glow */}
                    <div
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] blur-[120px] pointer-events-none"
                        style={{ background: 'rgba(139, 92, 246, 0.08)' }}
                    />
                    <div
                        className="absolute bottom-0 right-0 w-[400px] h-[200px] blur-[100px] pointer-events-none"
                        style={{ background: 'rgba(6, 182, 212, 0.06)' }}
                    />

                    <div className="relative z-10">
                        <h2
                            className="text-3xl md:text-5xl font-bold mb-5"
                            style={{ color: '#fff', letterSpacing: '-0.02em', lineHeight: 1.1 }}
                        >
                            Ready to Trade with{' '}
                            <span
                                style={{
                                    background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                an Edge?
                            </span>
                        </h2>
                        <p
                            className="text-base md:text-lg max-w-[500px] mx-auto mb-10"
                            style={{ color: 'rgb(161, 161, 170)', lineHeight: 1.7 }}
                        >
                            Join 15,000+ traders who use TradeX to decode the options market. Start your free trial today.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <a
                                href="#"
                                className="group inline-flex items-center gap-2 text-base font-semibold px-10 py-4 rounded-xl transition-all duration-200"
                                style={{
                                    background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
                                    color: '#fff',
                                    minHeight: '52px',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(139, 92, 246, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                Start Free Trial
                                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                            </a>
                            <a
                                href="#"
                                className="text-base font-semibold px-8 py-4 rounded-xl transition-all duration-200"
                                style={{
                                    color: 'rgb(218, 218, 218)',
                                    border: '2px solid rgb(63, 63, 63)',
                                    minHeight: '52px',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = '#A855F7';
                                    e.currentTarget.style.color = '#A855F7';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'rgb(63, 63, 63)';
                                    e.currentTarget.style.color = 'rgb(218, 218, 218)';
                                }}
                            >
                                Schedule Demo
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export const FooterSection = () => {
    return (
        <footer
            className="pt-20 pb-10 relative"
            style={{
                background: 'rgb(22, 23, 25)',
                borderTop: '1px solid rgba(255,255,255,0.06)',
            }}
        >
            <div className="max-w-[1200px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-5">
                            {/* <GavexLogo size={28} /> */}
                            <span className="text-lg font-bold text-white">TradeX</span>
                        </div>
                        <p
                            className="text-sm max-w-[280px] mb-6"
                            style={{ color: 'rgb(161, 161, 170)', lineHeight: 1.7 }}
                        >
                            Institutional-grade options analytics for the modern trader. Decode market maker positioning and trade with an edge.
                        </p>
                        <div className="flex gap-3">
                            {['X', 'in', 'YT'].map((social, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-200"
                                    style={{
                                        background: 'rgb(38, 40, 42)',
                                        color: 'rgb(161, 161, 170)',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)';
                                        e.currentTarget.style.color = '#fff';
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'rgb(38, 40, 42)';
                                        e.currentTarget.style.color = 'rgb(161, 161, 170)';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                    }}
                                >
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4
                            className="text-sm font-semibold mb-5 uppercase tracking-wider"
                            style={{ color: 'rgb(218, 218, 218)' }}
                        >
                            Product
                        </h4>
                        <ul className="flex flex-col gap-3">
                            {footerLinks.product.map((link, i) => (
                                <li key={i}>
                                    <a
                                        href={link.href}
                                        className="text-sm transition-colors duration-200"
                                        style={{ color: 'rgb(161, 161, 170)' }}
                                        onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = '#A855F7')}
                                        onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = 'rgb(161, 161, 170)')}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4
                            className="text-sm font-semibold mb-5 uppercase tracking-wider"
                            style={{ color: 'rgb(218, 218, 218)' }}
                        >
                            Company
                        </h4>
                        <ul className="flex flex-col gap-3">
                            {footerLinks.company.map((link, i) => (
                                <li key={i}>
                                    <a
                                        href={link.href}
                                        className="text-sm transition-colors duration-200"
                                        style={{ color: 'rgb(161, 161, 170)' }}
                                        onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = '#A855F7')}
                                        onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = 'rgb(161, 161, 170)')}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4
                            className="text-sm font-semibold mb-5 uppercase tracking-wider"
                            style={{ color: 'rgb(218, 218, 218)' }}
                        >
                            Legal
                        </h4>
                        <ul className="flex flex-col gap-3">
                            {footerLinks.legal.map((link, i) => (
                                <li key={i}>
                                    <a
                                        href={link.href}
                                        className="text-sm transition-colors duration-200"
                                        style={{ color: 'rgb(161, 161, 170)' }}
                                        onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = '#A855F7')}
                                        onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = 'rgb(161, 161, 170)')}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div
                    className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
                >
                    <p className="text-xs" style={{ color: 'rgb(161, 161, 170)' }}>
                        &copy; 2025 TradeX Terminal LLC. All rights reserved.
                    </p>
                    <p className="text-xs" style={{ color: 'rgb(100, 100, 110)' }}>
                        Options trading involves substantial risk. Past performance does not guarantee future results.
                    </p>
                </div>
            </div>
        </footer>
    );
};
