import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { features, platformFeatures } from '../../data/mock';
import { Check } from 'lucide-react';

const FeatureCard = ({ feature, index }: any) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="group relative p-7 rounded-2xl transition-all duration-300 cursor-default"
            style={{
                background: 'rgb(26, 28, 30)',
                border: '1px solid rgba(255,255,255,0.06)',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.4)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
            }}
        >
            {/* Top accent line */}
            <div
                className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(90deg, #8B5CF6 0%, #06B6D4 100%)' }}
            />

            <div className="flex items-start justify-between mb-5">
                <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(139, 92, 246, 0.12)' }}
                >
                    <feature.icon size={22} style={{ color: '#A855F7' }} />
                </div>
                <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md"
                    style={{
                        color: 'rgb(161, 161, 170)',
                        background: 'rgba(255,255,255,0.04)',
                    }}
                >
                    {feature.tag}
                </span>
            </div>

            <h3
                className="text-lg font-semibold mb-3"
                style={{ color: '#fff', letterSpacing: '-0.01em' }}
            >
                {feature.title}
            </h3>
            <p
                className="text-sm leading-relaxed"
                style={{ color: 'rgb(161, 161, 170)', lineHeight: '1.65' }}
            >
                {feature.description}
            </p>
        </motion.div>
    );
};

const PlatformDetail = ({ item, index, reversed }: any) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-16 items-center`}
        >
            {/* Text Side */}
            <div className="flex-1">
                <span
                    className="text-xs font-bold uppercase tracking-widest mb-3 inline-block"
                    style={{ color: '#A855F7' }}
                >
                    {item.subtitle}
                </span>
                <h3
                    className="text-3xl md:text-4xl font-bold mb-5"
                    style={{ color: '#fff', letterSpacing: '-0.02em', lineHeight: 1.15 }}
                >
                    {item.title}
                </h3>
                <p
                    className="text-base mb-8"
                    style={{ color: 'rgb(161, 161, 170)', lineHeight: 1.7 }}
                >
                    {item.description}
                </p>
                <ul className="flex flex-col gap-3">
                    {item.highlights.map((hl, i) => (
                        <li key={i} className="flex items-center gap-3">
                            <div
                                className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                                style={{ background: 'rgba(139, 92, 246, 0.15)' }}
                            >
                                <Check size={12} style={{ color: '#A855F7' }} />
                            </div>
                            <span className="text-sm font-medium" style={{ color: 'rgb(218, 218, 218)' }}>
                                {hl}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Visual Side */}
            <div className="flex-1 w-full">
                <div
                    className="relative rounded-2xl overflow-hidden"
                    style={{
                        background: 'rgb(26, 28, 30)',
                        border: '1px solid rgba(255,255,255,0.06)',
                    }}
                >
                    {/* Simulated heat map visualization */}
                    <div className="p-6 flex flex-col justify-center">
                        {index === 0 ? (
                            <HeatMapVisualization />
                        ) : (
                            <FlowVisualization />
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const HeatMapVisualization = () => {
    const colors = [
        ['#4c1d95', '#5b21b6', '#6d28d9', '#7c3aed', '#8B5CF6', '#a78bfa', '#7c3aed', '#6d28d9', '#5b21b6'],
        ['#06B6D4', '#0891b2', '#0e7490', '#0c4a6e', '#5b21b6', '#6d28d9', '#8B5CF6', '#22d3ee', '#06B6D4'],
        ['#5b21b6', '#6d28d9', '#8B5CF6', '#06B6D4', '#22d3ee', '#8B5CF6', '#7c3aed', '#5b21b6', '#4c1d95'],
        ['#06B6D4', '#0891b2', '#0e7490', '#0c4a6e', '#5b21b6', '#6d28d9', '#8B5CF6', '#22d3ee', '#06B6D4'],
        ['#6d28d9', '#06B6D4', '#22d3ee', '#8B5CF6', '#6d28d9', '#5b21b6', '#4c1d95', '#3b0764', '#2e1065'],
        ['#06B6D4', '#0891b2', '#0e7490', '#0c4a6e', '#5b21b6', '#6d28d9', '#8B5CF6', '#22d3ee', '#06B6D4'],
        ['#3b0764', '#4c1d95', '#5b21b6', '#6d28d9', '#7c3aed', '#8B5CF6', '#a78bfa', '#c4b5fd', '#ddd6fe'],
        ['#06B6D4', '#0891b2', '#0e7490', '#0c4a6e', '#5b21b6', '#6d28d9', '#8B5CF6', '#22d3ee', '#06B6D4'],
        ['#8B5CF6', '#7c3aed', '#6d28d9', '#5b21b6', '#4c1d95', '#0891b2', '#06B6D4', '#22d3ee', '#67e8f9'],

    ];

    return (
        <div className="space-y-1.5">
            <div className="flex items-center gap-4 mb-4">
                <span className="text-xs font-bold" style={{ color: '#A855F7' }}>SPX GEX</span>
                <span className="text-[10px]" style={{ color: 'rgb(161,161,170)' }}>Strike Range: 5800 - 6100</span>
            </div>
            {colors.map((row, ri) => (
                <div key={ri} className="flex gap-1.5">
                    <span className="text-[10px] w-10 flex items-center" style={{ color: 'rgb(161,161,170)' }}>
                        {5800 + ri * 60}
                    </span>
                    {row.map((color, ci) => (
                        <div
                            key={ci}
                            className="flex-1 h-8 rounded-sm transition-all duration-300 hover:scale-110 hover:z-10"
                            style={{ background: color, opacity: 0.85 }}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
};

const FlowVisualization = () => {
    const flows = [
        { time: '09:31', ticker: 'SPY', type: 'CALL', strike: '580', exp: '02/14', size: '2,450', premium: '$1.2M', sentiment: 'Bullish', iv: '18.4%', delta: '0.62', trade: 'Sweep' },
        { time: '09:33', ticker: 'TSLA', type: 'PUT', strike: '245', exp: '02/21', size: '5,100', premium: '$3.8M', sentiment: 'Bearish', iv: '42.1%', delta: '-0.48', trade: 'Block' },
        { time: '09:35', ticker: 'NVDA', type: 'CALL', strike: '950', exp: '03/21', size: '1,800', premium: '$5.2M', sentiment: 'Bullish', iv: '35.6%', delta: '0.71', trade: 'Sweep' },
        { time: '09:37', ticker: 'AAPL', type: 'CALL', strike: '230', exp: '02/14', size: '3,200', premium: '$890K', sentiment: 'Bullish', iv: '21.3%', delta: '0.58', trade: 'Split' },
        { time: '09:38', ticker: 'QQQ', type: 'PUT', strike: '510', exp: '02/28', size: '4,600', premium: '$2.1M', sentiment: 'Bearish', iv: '19.8%', delta: '-0.52', trade: 'Sweep' },
        { time: '09:42', ticker: 'META', type: 'PUT', strike: '480', exp: '02/21', size: '2,750', premium: '$1.7M', sentiment: 'Bearish', iv: '27.9%', delta: '-0.44', trade: 'Sweep' },
        { time: '09:45', ticker: 'AMZN', type: 'CALL', strike: '185', exp: '04/18', size: '3,900', premium: '$4.4M', sentiment: 'Bullish', iv: '29.5%', delta: '0.69', trade: 'Split' },
        { time: '09:47', ticker: 'MSFT', type: 'PUT', strike: '410', exp: '03/01', size: '4,200', premium: '$3.1M', sentiment: 'Bearish', iv: '24.7%', delta: '-0.51', trade: 'Block' },
    ];

    return (
        <div className="space-y-1">
            <div className="flex items-center gap-4 mb-3">
                <span className="text-xs font-bold" style={{ color: '#A855F7' }}>Options Flow</span>
                <span className="text-[10px]" style={{ color: 'rgb(161,161,170)' }}>Unusual Activity</span>
            </div>

            {/* Header */}
            <div
                className="flex gap-2 text-[9px] font-semibold uppercase tracking-wider pb-2"
                style={{ color: 'rgb(161,161,170)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
            >
                <span className="w-10">Time</span>
                <span className="w-12">Ticker</span>
                <span className="w-8">Type</span>
                <span className="w-12">Strike</span>
                <span className="w-12">Exp</span>
                <span className="w-10">IV</span>
                <span className="w-10">Delta</span>
                <span className="w-14">Trade</span>
                <span className="flex-1">Size</span>
                <span className="w-16 text-right">Sentiment</span>
                <span className="w-16 text-right">Premium</span>
            </div>

            {flows.map((flow, i) => (
                <div
                    key={i}
                    className="flex gap-2 items-center py-1.5 text-[11px]"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}
                >
                    <span className="w-10 text-zinc-400">{flow.time}</span>
                    <span className="w-12 font-semibold text-white">{flow.ticker}</span>

                    <span
                        className="w-8 font-bold text-[10px]"
                        style={{ color: flow.type === 'CALL' ? '#06B6D4' : '#f87171' }}
                    >
                        {flow.type}
                    </span>

                    <span className="w-12 text-zinc-300">${flow.strike}</span>
                    <span className="w-12 text-zinc-400">{flow.exp}</span>
                    <span className="w-10 text-zinc-400">{flow.iv}</span>
                    <span className="w-10 text-zinc-400">{flow.delta}</span>
                    <span className="w-14 text-zinc-300">{flow.trade}</span>
                    <span className="flex-1 text-zinc-300">{flow.size}</span>

                    <span
                        className="w-16 text-right font-semibold"
                        style={{ color: flow.sentiment === 'Bullish' ? '#10B981' : '#EF4444' }}
                    >
                        {flow.sentiment}
                    </span>
                    <span className="w-16 text-right font-semibold" style={{ color: '#A855F7' }}>
                        {flow.premium}
                    </span>

                </div>
            ))}
        </div>
    );
};


export const FeaturesSection = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <>
            {/* Features Grid */}
            <section id="features" className="py-8 md:py-8 pb-20 md:pb-20 relative" style={{ background: 'rgb(17, 17, 19)' }}>
                <div className="px-16">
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
                            Platform Features
                        </span>
                        <h2
                            className="text-3xl md:text-5xl font-bold mb-5"
                            style={{ color: '#fff', letterSpacing: '-0.02em', lineHeight: 1.1 }}
                        >
                            Everything You Need to{' '}
                            <span
                                style={{
                                    background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                Trade Smarter
                            </span>
                        </h2>
                        <p
                            className="text-base md:text-lg max-w-[550px] mx-auto"
                            style={{ color: 'rgb(161, 161, 170)', lineHeight: 1.7 }}
                        >
                            Professional-grade options analytics tools designed for traders who demand an edge.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {features.map((feature, i) => (
                            <FeatureCard key={i} feature={feature} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Platform Details */}
            <section id="platform" className="py-4 md:py-4 relative" style={{ background: 'rgb(17, 17, 19)' }}>
                <div className="px-16 space-y-10 md:space-y-20">
                    {platformFeatures.map((item, i) => (
                        <PlatformDetail key={i} item={item} index={i} reversed={i % 2 !== 0} />
                    ))}
                </div>
            </section>
        </>
    );
};