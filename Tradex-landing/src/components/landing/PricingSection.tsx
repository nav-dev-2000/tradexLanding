import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { pricingPlans, testimonials } from '../../data/mock';
import { Check, Star } from 'lucide-react';

// const GAVEX_URL = 'https://gavexterminal.com';

const PricingCard = ({ plan, index }: { plan: any, index: number }) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative p-8 rounded-2xl transition-all duration-300 flex flex-col ${plan.highlighted ? '' : ''
                }`}
            style={{
                background: plan.highlighted ? 'rgb(26, 28, 30)' : 'rgb(22, 23, 25)',
                border: plan.highlighted
                    ? '2px solid rgba(139, 92, 246, 0.5)'
                    : '1px solid rgba(255,255,255,0.06)',
                boxShadow: plan.highlighted ? '0 0 40px rgba(139, 92, 246, 0.1)' : 'none',
            }}
        >
            {plan.highlighted && (
                <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider"
                    style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)', color: '#fff' }}
                >
                    Recommended
                </div>
            )}

            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2" style={{ color: '#fff' }}>
                    {plan.name}
                </h3>
                <p className="text-sm" style={{ color: 'rgb(161, 161, 170)' }}>
                    {plan.description}
                </p>
            </div>

            <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold" style={{ color: '#fff' }}>
                    {plan.price}
                </span>
                {plan.period && (
                    <span className="text-sm" style={{ color: 'rgb(161, 161, 170)' }}>
                        {plan.period}
                    </span>
                )}
            </div>

            <ul className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                        <div
                            className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                            style={{ background: plan.highlighted ? 'rgba(139, 92, 246, 0.15)' : 'rgba(255,255,255,0.04)' }}
                        >
                            <Check size={12} style={{ color: plan.highlighted ? '#A855F7' : 'rgb(161, 161, 170)' }} />
                        </div>
                        <span className="text-sm" style={{ color: 'rgb(218, 218, 218)' }}>
                            {feature}
                        </span>
                    </li>
                ))}
            </ul>

            <a
                href="#"
                className="w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 text-center block"
                style={{
                    background: plan.highlighted ? 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)' : 'transparent',
                    color: plan.highlighted ? '#fff' : 'rgb(218, 218, 218)',
                    border: plan.highlighted ? 'none' : '2px solid rgb(63, 63, 63)',
                }}
                onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
                    if (plan.highlighted) {
                        e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.4)';
                    } else {
                        e.currentTarget.style.borderColor = '#A855F7';
                        e.currentTarget.style.color = '#A855F7';
                    }
                    e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {
                    if (plan.highlighted) {
                        e.currentTarget.style.boxShadow = 'none';
                    } else {
                        e.currentTarget.style.borderColor = 'rgb(63, 63, 63)';
                        e.currentTarget.style.color = 'rgb(218, 218, 218)';
                    }
                    e.currentTarget.style.transform = 'translateY(0)';
                }}
            >
                {plan.cta}
            </a>
        </motion.div>
    );
};

export const PricingSection = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

    return (
        <section id="pricing" className="py-6 md:py-6 relative" style={{ background: 'rgb(17, 17, 19)' }}>
            <div className="max-w-[1200px] mx-auto px-6">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span
                        className="text-xs font-bold uppercase tracking-widest mb-4 inline-block"
                        style={{ color: '#A855F7' }}
                    >
                        Pricing
                    </span>
                    <h2
                        className="text-3xl md:text-5xl font-bold mb-5"
                        style={{ color: '#fff', letterSpacing: '-0.02em', lineHeight: 1.1 }}
                    >
                        Simple, Transparent Pricing
                    </h2>
                    <p
                        className="text-base md:text-lg max-w-[500px] mx-auto"
                        style={{ color: 'rgb(161, 161, 170)', lineHeight: 1.7 }}
                    >
                        Start with a 7-day free trial. No credit card required.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[700px] mx-auto">
                    {pricingPlans.map((plan, i) => (
                        <PricingCard key={i} plan={plan} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export const TestimonialsSection = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

    return (
        <section className="py-16 md:py-20 relative" style={{ background: 'rgb(17, 17, 19)' }}>
            {/* Divider */}
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.2), transparent)' }} />

            <div className="max-w-[1200px] mx-auto px-6">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span
                        className="text-xs font-bold uppercase tracking-widest mb-4 inline-block"
                        style={{ color: '#A855F7' }}
                    >
                        Testimonials
                    </span>
                    <h2
                        className="text-3xl md:text-5xl font-bold"
                        style={{ color: '#fff', letterSpacing: '-0.02em', lineHeight: 1.1 }}
                    >
                        Trusted by Thousands of Traders
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="p-7 rounded-2xl transition-all duration-300"
                            style={{
                                background: 'rgb(26, 28, 30)',
                                border: '1px solid rgba(255,255,255,0.06)',
                            }}
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, si) => (
                                    <Star key={si} size={14} fill="#A855F7" style={{ color: '#A855F7' }} />
                                ))}
                            </div>
                            <p
                                className="text-sm mb-6"
                                style={{ color: 'rgb(218, 218, 218)', lineHeight: 1.7 }}
                            >
                                "{t.quote}"
                            </p>
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold"
                                    style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#A855F7' }}
                                >
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="text-sm font-semibold" style={{ color: '#fff' }}>
                                        {t.name}
                                    </div>
                                    <div className="text-xs" style={{ color: 'rgb(161, 161, 170)' }}>
                                        {t.role}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
