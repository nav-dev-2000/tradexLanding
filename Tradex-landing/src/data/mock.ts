import { BarChart3, Activity, Bell, Calendar, ArrowUpDown, Waves, Target, Grid3X3, Zap, Shield, Globe } from 'lucide-react';

export const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Platform', href: '#platform' },
    { label: 'Pricing', href: '#pricing' },
];

export const heroStats = [
    { value: '2.5M+', label: 'Options Contracts Tracked Daily' },
    { value: '50ms', label: 'Real-Time Data Latency' },
    { value: '15K+', label: 'Active Traders' },
    { value: '99.9%', label: 'Platform Uptime' },
];

export const features = [
    {
        icon: Grid3X3,
        title: 'GEX / VEX Heat Maps',
        description: 'Visualize gamma and vanna exposure across strikes with color-coded heat maps. Spot key support and resistance levels instantly.',
        tag: 'Core',
    },
    {
        icon: Activity,
        title: 'Options Flow',
        description: 'Track real-time unusual options activity and smart money flows. Filter by size, sentiment, and expiration to find high-conviction trades.',
        tag: 'Popular',
    },
    {
        icon: Bell,
        title: 'Alert Chains',
        description: 'Set custom alerts for GEX flips, unusual volume spikes, and key exposure levels. Never miss a critical market signal.',
        tag: 'New',
    },
    {
        icon: BarChart3,
        title: 'Net Premium & Volume',
        description: 'Analyze net premium flow and volume distributions across strikes and expirations. Understand where the real money is positioned.',
        tag: 'Analytics',
    },
    {
        icon: Waves,
        title: 'Market Tide',
        description: 'Monitor aggregate market sentiment through cumulative premium, delta, and volume flows. Gauge institutional positioning in real-time.',
        tag: 'Insight',
    },
    {
        icon: Calendar,
        title: 'Earnings Calendar',
        description: 'Plan your trades around earnings with expected moves, implied volatility, and historical accuracy data for every reporting company.',
        tag: 'Planning',
    },
    {
        icon: ArrowUpDown,
        title: 'Movers & Shakers',
        description: 'Track the biggest gainers and losers in real-time. Identify momentum shifts before they become mainstream news.',
        tag: 'Trending',
    },
    {
        icon: Target,
        title: 'Market Maker Positions',
        description: 'See where market makers are hedged and where dealer gamma flips from positive to negative. Trade with the edge, not against it.',
        tag: 'Pro',
    },
];

export const platformFeatures = [
    {
        title: 'Institutional-Grade Heat Maps',
        subtitle: 'See What Market Makers See',
        description: 'Our proprietary heat map engine processes millions of options contracts in real-time, mapping gamma (GEX), vanna (VEX), and charm exposures across every strike price. Color-coded cells reveal exactly where dealers are positioned — giving you the same edge as institutional traders.',
        highlights: ['Multi-expiration GEX overlays', 'Real-time strike-level exposure', 'Color-coded risk visualization', 'Historical comparison mode'],
    },
    {
        title: 'Smart Options Flow Scanner',
        subtitle: 'Follow the Smart Money',
        description: 'Our advanced flow scanner filters out the noise and surfaces only the most significant options trades. Identify unusual activity, block trades, and sweep orders that signal institutional intent — all in a clean, actionable interface.',
        highlights: ['Unusual activity detection', 'Block trade identification', 'Multi-leg strategy recognition', 'Sector-level aggregation'],
    },
];

export const pricingPlans = [
    {
        name: 'Free Trial',
        price: 'Free',
        period: 'for 7 days',
        description: 'Experience the full power of tradeX with all features unlocked.',
        features: ['GEX / VEX Heat Maps', 'Advanced Options Flow', 'Market Tide Analytics', 'MM Position Tracking', 'Options Chains', 'Earnings Calendar', 'Movers'],
        cta: 'Start Free Trial',
        highlighted: false,
    },
    {
        name: 'Professional',
        price: '$100',
        period: '/month',
        description: 'Full access to all features for serious traders.',
        features: ['GEX / VEX Heat Maps', 'Advanced Options Flow', 'Market Tide Analytics', 'MM Position Tracking', 'Options Chains', 'Earnings Calendar', 'Movers'],
        cta: 'Get Started',
        highlighted: true,
    },
];

export const testimonials = [
    {
        name: 'Marcus Chen',
        role: 'Options Trader, 8 years',
        quote: 'tradeX completely changed how I approach the market. The GEX heat maps alone have paid for the subscription 100x over.',
        avatar: 'MC',
    },
    {
        name: 'Sarah Williams',
        role: 'Portfolio Manager',
        quote: 'The Market Maker position data is unlike anything else on the market. It is like having x-ray vision into institutional positioning.',
        avatar: 'SW',
    },
    {
        name: 'David Park',
        role: 'Quantitative Analyst',
        quote: 'The data quality and latency are institutional-grade. We integrated tradeX into our quant models and saw immediate improvements.',
        avatar: 'DP',
    },
];

export const footerLinks = {
    product: [
        { label: 'Features', href: '#features' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'API Docs', href: '#' },
        { label: 'Changelog', href: '#' },
    ],
    company: [
        { label: 'Blog', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Contact', href: '#' },
    ],
    legal: [
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms of Service', href: '#' },
        { label: 'Disclaimer', href: '#' },
        { label: 'Risk Disclosure', href: '#' },
    ],
};
