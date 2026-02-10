import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { heroStats } from '../../data/mock';
import { ArrowRight, Play } from 'lucide-react';

// const GAVEX_URL = 'https://gavexterminal.com';

export const HeroSection = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section
            className="relative min-h-screen flex items-center overflow-hidden pt-[72px]"
            style={{ background: 'rgb(17, 17, 19)' }}
        >
            {/* Background effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Radial gradient glow */}
                <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px]"
                    style={{
                        background: 'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.06) 0%, transparent 70%)',
                    }}
                />
                {/* Grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                        backgroundSize: '60px 60px',
                    }}
                />
                {/* Floating orbs */}
                <div
                    className="absolute top-[20%] right-[10%] w-[300px] h-[300px] rounded-full blur-[120px]"
                    style={{ background: 'rgba(6, 182, 212, 0.08)' }}
                />
                <div
                    className="absolute bottom-[20%] left-[5%] w-[250px] h-[250px] rounded-full blur-[100px]"
                    style={{ background: 'rgba(139, 92, 246, 0.08)' }}
                />
            </div>

            <div className="max-w-[1200px] mx-auto px-6 w-full relative z-10" ref={ref}>
                <div className="flex flex-col items-center text-center max-w-[800px] mx-auto">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="mb-8"
                    >
                        <span
                            className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full"
                            style={{
                                background: 'rgba(139, 92, 246, 0.12)',
                                color: '#A855F7',
                                border: '1px solid rgba(139, 92, 246, 0.25)',
                            }}
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] animate-pulse" />
                            Now Live — Real-Time Options Intelligence
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mb-6"
                        style={{
                            fontSize: 'clamp(36px, 5.5vw, 64px)',
                            fontWeight: 700,
                            lineHeight: 1.05,
                            letterSpacing: '-0.03em',
                            color: '#fff',
                        }}
                    >
                        Decode the Options Market{' '}
                        <span
                            style={{
                                background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            in Real-Time
                        </span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.35 }}
                        className="mb-10 max-w-[580px]"
                        style={{
                            fontSize: '18px',
                            lineHeight: 1.7,
                            color: 'rgb(161, 161, 170)',
                        }}
                    >
                        GEX & VEX heat maps, options flow, market maker positioning, and smart alerts —
                        everything you need to trade with an institutional edge.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="flex flex-wrap items-center justify-center gap-4 mb-16"
                    >
                        <a
                            href="#"
                            className="group inline-flex items-center gap-2 text-base font-semibold px-8 py-4 rounded-xl transition-all duration-200 relative overflow-hidden"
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
                            href="#platform"
                            className="group inline-flex items-center gap-2 text-base font-semibold px-8 py-4 rounded-xl transition-all duration-200"
                            style={{
                                background: 'transparent',
                                color: 'rgb(218, 218, 218)',
                                border: '2px solid rgb(63, 63, 63)',
                                minHeight: '52px',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = '#A855F7';
                                e.currentTarget.style.color = '#A855F7';
                                e.currentTarget.style.background = 'rgba(139, 92, 246, 0.08)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = 'rgb(63, 63, 63)';
                                e.currentTarget.style.color = 'rgb(218, 218, 218)';
                                e.currentTarget.style.background = 'transparent';
                            }}
                        >
                            <Play size={18} />
                            Watch Demo
                        </a>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.65 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 w-full max-w-[700px]"
                    >
                        {heroStats.map((stat, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <span
                                    className="text-2xl md:text-3xl font-bold mb-1"
                                    style={{
                                        background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                >
                                    {stat.value}
                                </span>
                                <span
                                    className="text-xs font-medium text-center"
                                    style={{ color: 'rgb(161, 161, 170)' }}
                                >
                                    {stat.label}
                                </span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
