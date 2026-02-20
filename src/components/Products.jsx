import { useRef, useEffect, useState, useCallback } from 'react';

/* ── tiny responsive hook ─────────────────────────────── */
const useIsMobile = (bp = 640) => {
    const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth <= bp);
    useEffect(() => {
        const mq = window.matchMedia(`(max-width: ${bp}px)`);
        const handler = (e) => setIsMobile(e.matches);
        mq.addEventListener('change', handler);
        return () => mq.removeEventListener('change', handler);
    }, [bp]);
    return isMobile;
};
const useIsTablet = () => {
    const [isTablet, setIsTablet] = useState(() => typeof window !== 'undefined' && window.innerWidth <= 1024 && window.innerWidth > 640);
    useEffect(() => {
        const mq = window.matchMedia('(max-width: 1024px) and (min-width: 641px)');
        const handler = (e) => setIsTablet(e.matches);
        mq.addEventListener('change', handler);
        return () => mq.removeEventListener('change', handler);
    }, []);
    return isTablet;
};
import {
    motion,
    useInView,
    useScroll,
    useTransform,
    AnimatePresence,
} from 'framer-motion';
import {
    Lightbulb, Eye, Layers, Monitor, Leaf, Wrench,
    ArrowRight, ChevronDown, ArrowLeft, X,
} from 'lucide-react';

/* ══════════════════════════════════════════════════════════════════
   DATA  –  icons, accents, gradients, full rich content
══════════════════════════════════════════════════════════════════ */
const iconMap = {
    'InfAIra Advisory': Lightbulb,
    'InfAIra CVS': Eye,
    'InfAIra Twin': Layers,
    'InfAIra Command': Monitor,
    'InfAIra Sustain': Leaf,
    'InfAIra Ops': Wrench,
};

const accentMap = {
    'InfAIra Advisory': { from: '#0a517e', to: '#1197b9' },
    'InfAIra CVS': { from: '#0c7996', to: '#16a3ae' },
    'InfAIra Twin': { from: '#077aab', to: '#1197b9' },
    'InfAIra Command': { from: '#016da3', to: '#0a517e' },
    'InfAIra Sustain': { from: '#0c7996', to: '#1197b9' },
    'InfAIra Ops': { from: '#0681ad', to: '#077aab' },
};

const fallbackGradients = {
    'InfAIra Advisory': 'linear-gradient(135deg,#e8f4fd 0%,#d1edf8 100%)',
    'InfAIra CVS': 'linear-gradient(135deg,#e8f8f9 0%,#c8eef1 100%)',
    'InfAIra Twin': 'linear-gradient(135deg,#f0f7ff 0%,#d6eaf8 100%)',
    'InfAIra Command': 'linear-gradient(135deg,#e3f2fd 0%,#bbdefb 100%)',
    'InfAIra Sustain': 'linear-gradient(135deg,#e8f4fd 0%,#d1edf8 100%)',
    'InfAIra Ops': 'linear-gradient(135deg,#eaf4fb 0%,#d6eaf8 100%)',
};

/* hero teaser paragraphs (2 per card shown in scroll view) */
const teaserContent = {
    'InfAIra Advisory': [
        'Every transformation begins with insight. InfAIra Advisory helps organisations move confidently from ambition to execution — aligning sustainability, digital readiness, and AI-driven performance.',
        'We partner with developers, city agencies, and asset owners to build AI-ready masterplans — where every investment, process, and policy decision contributes to measurable sustainability and operational excellence.',
    ],
    'InfAIra CVS': [
        'Imagine a city or building that can see, understand, and act. InfAIra CVS brings computer vision to life — transforming everyday camera feeds into actionable intelligence for safer, smarter environments.',
        'Seamlessly integrated with InfAIra Command and InfAIra Ops, the platform extends human capability — automating alerts, triggering responses, and improving service quality in real time.',
    ],
    'InfAIra Twin': [
        'The physical world is dynamic. Your digital model should be too. InfAIra Twin creates a living, breathing mirror of your assets — connecting 3D models, BIM, IoT, and AI into one intuitive platform.',
        'By weaving together data from sensors, meters, and workflows, it enables predictive maintenance, energy optimisation, and seamless collaboration across disciplines.',
    ],
    'InfAIra Command': [
        'Modern infrastructure runs on complexity — countless systems working in parallel. InfAIra Command brings it all together: a unified command-and-control environment that transforms operations into orchestration.',
        'Visual dashboards, live maps, and intelligent alerts allow operators to respond instantly, collaborate effectively, and plan proactively — backed by AI and digital-twin intelligence.',
    ],
    'InfAIra Sustain': [
        'Sustainability is no longer a report — it\'s a responsibility. InfAIra Sustain gives organisations the power to track, optimise, and communicate their ESG performance in real time.',
        'AI-driven analytics forecast consumption, highlight inefficiencies, and recommend corrective action — helping clients meet net-zero goals without compromising cost or comfort.',
    ],
    'InfAIra Ops': [
        'Operational excellence is not about doing more — it\'s about doing better. InfAIra Ops redefines Facility Management through predictive intelligence and outcome-based service delivery.',
        'Whether managing a single building or a global portfolio, InfAIra Ops helps you run leaner, greener, and more reliably — validated by live performance data.',
    ],
};

/*
  Full rich content shown in the detail panel.
  Each item: { type: 'p' | 'highlight' | 'quote', text: string }
*/
const richContent = {
    'InfAIra Advisory': [
        { type: 'p', text: 'Every transformation begins with insight. InfAIra Advisory helps organisations move confidently from ambition to execution — aligning sustainability, digital readiness, and AI-driven performance.' },
        { type: 'p', text: 'We partner with developers, city agencies, and asset owners to build AI-ready masterplans — where every investment, process, and policy decision contributes to measurable sustainability and operational excellence.' },
        { type: 'p', text: 'Our consultants combine decades of domain expertise with cutting-edge analytics to translate complex data into clear strategies.' },
        { type: 'p', text: 'From smart-city playbooks to ESG-aligned infrastructure roadmaps, InfAIra Advisory sets the foundation for intelligent, compliant, and future-proof operations.' },
        { type: 'p', text: 'Providing recommendations to the city and municipality in developing and implementing smart city strategies and initiatives that leverage digital technologies, data, and connectivity to improve quality of life for citizens, enhance environmental sustainability, and optimise resource utilization.' },
        { type: 'highlight', text: 'Our impact: clarity in direction, confidence in compliance, and continuity in value — from strategy to sensors, from planning to performance.' },
    ],
    'InfAIra CVS': [
        { type: 'p', text: 'Imagine a city or building that can see, understand, and act. InfAIra CVS brings computer vision to life — transforming everyday camera feeds into actionable intelligence for safer, smarter environments.' },
        { type: 'p', text: 'By applying deep learning to visual data, CVS detects anomalies, monitors occupancy, identifies risks, and ensures compliance — all in real time. It learns patterns of movement and behaviour to anticipate issues before they become incidents.' },
        { type: 'p', text: 'Seamlessly integrated with InfAIra Command and InfAIra Ops, the platform extends human capability — automating alerts, triggering responses, and improving service quality.' },
        { type: 'highlight', text: 'InfAIra CVS turns vision into vigilance — empowering cities, campuses, and workplaces to stay secure, efficient, and responsive at every moment.' },
    ],
    'InfAIra Twin': [
        { type: 'p', text: 'The physical world is dynamic. Your digital model should be too. InfAIra Twin creates a living, breathing mirror of your assets — connecting 3D models, BIM, IoT, and AI into one intuitive platform that evolves as your environment changes.' },
        { type: 'p', text: 'The platform provides comprehensive integration layers, middleware orchestration, real-time monitoring and control, and advanced 2D/3D digital twin visualization capabilities.' },
        { type: 'p', text: 'Whether you\'re managing a high-rise, a campus, or an entire city, InfAIra Twin lets you see what\'s happening, why it\'s happening, and what will happen next.' },
        { type: 'p', text: 'By weaving together data from sensors, meters, and workflows, it enables predictive maintenance, energy optimisation, and seamless collaboration across disciplines.' },
        { type: 'highlight', text: 'InfAIra Twin turns information into intelligence — and intelligence into foresight.' },
    ],
    'InfAIra Command': [
        { type: 'p', text: 'Modern infrastructure runs on complexity — countless systems working in parallel. InfAIra Command brings it all together: a unified command-and-control environment that transforms operations into orchestration.' },
        { type: 'p', text: 'From security and energy to maintenance and sustainability, Command provides real-time situational awareness and decision support.' },
        { type: 'p', text: 'Visual dashboards, live maps, and intelligent alerts allow operators to respond instantly, collaborate effectively, and plan proactively.' },
        { type: 'p', text: 'Backed by AI and digital-twin intelligence, Command is more than a control centre — it\'s the heart of your connected enterprise.' },
        { type: 'quote', text: 'See everything. Know more. Act faster.' },
    ],
    'InfAIra Sustain': [
        { type: 'p', text: 'Sustainability is no longer a report — it\'s a responsibility. InfAIra Sustain gives organisations the power to track, optimise, and communicate their ESG performance in real time.' },
        { type: 'p', text: 'By connecting meters, sensors, and systems, Sustain transforms raw environmental data into meaningful insight.' },
        { type: 'p', text: 'Energy, water, carbon, and waste indicators are continuously monitored and reported in alignment with Green Mark, GRESB, and global ESG standards.' },
        { type: 'p', text: 'AI-driven analytics forecast consumption, highlight inefficiencies, and recommend corrective action — helping clients meet net-zero goals without compromising cost or comfort.' },
        { type: 'highlight', text: 'InfAIra Sustain makes sustainability visible — proving that performance and responsibility can grow together.' },
    ],
    'InfAIra Ops': [
        { type: 'p', text: 'Operational excellence is not about doing more — it\'s about doing better. InfAIra Ops redefines Facility Management through predictive intelligence and outcome-based service delivery.' },
        { type: 'p', text: 'Powered by AI/ML and digital-twin analytics, InfAIra Ops transforms maintenance from routine to responsive. It continuously monitors asset health, detects anomalies, predicts failures, and recommends the most efficient interventions.' },
        { type: 'p', text: 'Whether managing a single building or a global portfolio, InfAIra Ops helps you run leaner, greener, and more reliably than ever before.' },
        { type: 'highlight', text: 'The result: lower costs, reduced downtime, extended equipment life, and improved occupant satisfaction — all validated by live performance data.' },
    ],
};

const padNum = (n) => String(n).padStart(2, '0');

/* ══════════════════════════════════════════════════════════════════
   DETAIL PANEL  –  full-screen overlay
══════════════════════════════════════════════════════════════════ */
const DetailPanel = ({ item, onClose }) => {
    const panelRef = useRef(null);
    const contentRef = useRef(null);
    const [scrollPct, setScrollPct] = useState(0);
    const [stickyVisible, setStickyVisible] = useState(false);

    const Icon = iconMap[item.name] || Lightbulb;
    const accent = accentMap[item.name] || { from: '#0a517e', to: '#1197b9' };
    const blocks = richContent[item.name] || [{ type: 'p', text: item.description }];

    /* track scroll inside the panel */
    const handlePanelScroll = useCallback(() => {
        const el = contentRef.current;
        if (!el) return;
        const pct = el.scrollTop / (el.scrollHeight - el.clientHeight || 1);
        setScrollPct(Math.min(1, pct));
        setStickyVisible(el.scrollTop > 80);
    }, []);

    /* keyboard close */
    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    /* Framer variants */
    const panelVariants = {
        hidden: { x: '100%', opacity: 0 },
        visible: { x: 0, opacity: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
        exit: { x: '100%', opacity: 0, transition: { duration: 0.42, ease: [0.55, 0, 0.78, 0] } },
    };

    const overlayVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.35 } },
        exit: { opacity: 0, transition: { duration: 0.35, delay: 0.1 } },
    };

    const contentVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
    };

    const itemVariant = {
        hidden: { opacity: 0, y: 22 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
    };

    return (
        <>
            {/* ── Backdrop ─────────────────────────────────────────────── */}
            <motion.div
                key="backdrop"
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={onClose}
                style={{
                    position: 'fixed',
                    inset: 0,
                    background: 'rgba(5, 30, 46, 0.55)',
                    backdropFilter: 'blur(6px)',
                    WebkitBackdropFilter: 'blur(6px)',
                    zIndex: 900,
                }}
                aria-hidden="true"
            />

            {/* ── Panel ────────────────────────────────────────────────── */}
            <motion.div
                ref={panelRef}
                key="panel"
                variants={panelVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                role="dialog"
                aria-modal="true"
                aria-label={`${item.name} details`}
                style={{
                    position: 'fixed',
                    top: 0,
                    right: 0,
                    bottom: 0,
                    width: 'min(680px, 100vw)',
                    background: '#fff',
                    zIndex: 950,
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    boxShadow: '-24px 0 80px rgba(5,30,46,0.18)',
                }}
            >
                {/* ── Scroll progress bar ──────────────────────────────── */}
                <motion.div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        height: '3px',
                        background: `linear-gradient(90deg, ${accent.from}, ${accent.to})`,
                        width: `${scrollPct * 100}%`,
                        zIndex: 10,
                        pointerEvents: 'none',
                        borderRadius: '0 2px 2px 0',
                        transition: 'width 0.1s linear',
                    }}
                />

                {/* ── Decorative background blobs ──────────────────────── */}
                <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
                    <div style={{
                        position: 'absolute', top: '-80px', right: '-80px',
                        width: '320px', height: '320px', borderRadius: '50%',
                        background: `radial-gradient(circle, ${accent.from}0e 0%, transparent 70%)`,
                    }} />
                    <div style={{
                        position: 'absolute', bottom: '10%', left: '-60px',
                        width: '260px', height: '260px', borderRadius: '50%',
                        background: `radial-gradient(circle, ${accent.to}0a 0%, transparent 70%)`,
                    }} />
                </div>

                {/* ── Sticky mini-header (appears after scroll) ──────── */}
                <AnimatePresence>
                    {stickyVisible && (
                        <motion.div
                            key="stickybar"
                            initial={{ y: -48, opacity: 0 }}
                            animate={{ y: 0, opacity: 1, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
                            exit={{ y: -48, opacity: 0, transition: { duration: 0.25 } }}
                            style={{
                                position: 'absolute',
                                top: 3,           /* sit just below progress bar */
                                left: 0, right: 0,
                                height: '52px',
                                background: 'rgba(255,255,255,0.92)',
                                backdropFilter: 'blur(12px)',
                                WebkitBackdropFilter: 'blur(12px)',
                                borderBottom: '1px solid rgba(10,81,126,0.08)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '0 24px 0 28px',
                                zIndex: 9,
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Icon size={16} color={accent.from} strokeWidth={2} />
                                <span style={{ fontSize: '0.85rem', fontWeight: '700', color: accent.from, letterSpacing: '-0.01em' }}>
                                    {item.name}
                                </span>
                            </div>
                            <button
                                onClick={onClose}
                                aria-label="Close panel"
                                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', padding: '4px' }}
                            >
                                <X size={18} color="#64748b" />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* ── Scrollable content ───────────────────────────────── */}
                <div
                    ref={contentRef}
                    onScroll={handlePanelScroll}
                    style={{
                        flex: 1,
                        overflowY: 'auto',
                        overflowX: 'hidden',
                        padding: '0',
                        position: 'relative',
                        zIndex: 1,
                    }}
                >
                    {/* Header area with gradient band */}
                    <div style={{
                        padding: 'clamp(40px, 6vw, 64px) clamp(28px, 6vw, 56px) 36px',
                        background: `linear-gradient(160deg, ${accent.from}08 0%, ${accent.to}05 50%, transparent 100%)`,
                        borderBottom: `1px solid ${accent.from}10`,
                    }}>
                        {/* Back / close row */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '36px' }}>
                            <motion.button
                                whileHover={{ x: -3 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={onClose}
                                aria-label="Back to solutions"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    background: `${accent.from}10`,
                                    border: 'none',
                                    borderRadius: '100px',
                                    padding: '8px 18px 8px 12px',
                                    cursor: 'pointer',
                                    color: accent.from,
                                    fontSize: '0.82rem',
                                    fontWeight: '600',
                                    fontFamily: 'Inter, sans-serif',
                                    letterSpacing: '0.01em',
                                    transition: 'background 0.2s',
                                }}
                            >
                                <ArrowLeft size={14} strokeWidth={2.5} />
                                Back
                            </motion.button>

                            <motion.button
                                whileHover={{ rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={onClose}
                                aria-label="Close"
                                style={{
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '50%',
                                    border: `1px solid ${accent.from}18`,
                                    background: 'transparent',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    color: '#64748b',
                                    transition: 'all 0.2s',
                                }}
                            >
                                <X size={16} />
                            </motion.button>
                        </div>

                        {/* Icon + title */}
                        <motion.div
                            variants={contentVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            <motion.div
                                variants={itemVariant}
                                style={{
                                    width: '64px', height: '64px',
                                    borderRadius: '20px',
                                    background: `linear-gradient(135deg, ${accent.from}16, ${accent.to}26)`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: '24px',
                                    boxShadow: `0 8px 24px ${accent.from}18`,
                                }}
                            >
                                <Icon size={28} color={accent.from} strokeWidth={1.7} />
                            </motion.div>

                            <motion.h2
                                variants={itemVariant}
                                style={{
                                    fontSize: 'clamp(1.9rem, 4vw, 2.8rem)',
                                    fontWeight: '800',
                                    color: '#051e2e',
                                    lineHeight: 1.1,
                                    letterSpacing: '-0.03em',
                                    marginBottom: '10px',
                                }}
                            >
                                {item.name}
                            </motion.h2>

                            <motion.p
                                variants={itemVariant}
                                style={{
                                    fontSize: '1.05rem',
                                    fontStyle: 'italic',
                                    color: accent.from,
                                    fontWeight: '500',
                                    marginBottom: '20px',
                                    opacity: 0.85,
                                    lineHeight: 1.5,
                                }}
                            >
                                {item.tagline}
                            </motion.p>

                            {/* Decorative divider */}
                            <motion.div
                                variants={itemVariant}
                                style={{
                                    height: '2px',
                                    width: '48px',
                                    background: `linear-gradient(90deg, ${accent.from}, ${accent.to})`,
                                    borderRadius: '1px',
                                }}
                            />
                        </motion.div>
                    </div>

                    {/* Body content */}
                    <motion.div
                        variants={contentVariants}
                        initial="hidden"
                        animate="visible"
                        style={{ padding: 'clamp(36px, 5vw, 52px) clamp(28px, 6vw, 56px) 80px' }}
                    >
                        {blocks.map((block, i) => {
                            if (block.type === 'highlight') {
                                return (
                                    <motion.div
                                        key={i}
                                        variants={itemVariant}
                                        style={{
                                            margin: '32px 0',
                                            padding: '22px 26px',
                                            borderLeft: `4px solid ${accent.from}`,
                                            borderRadius: '0 12px 12px 0',
                                            background: `linear-gradient(135deg, ${accent.from}08, ${accent.to}05)`,
                                        }}
                                    >
                                        <p style={{
                                            fontSize: '1.05rem',
                                            fontWeight: '600',
                                            color: accent.from,
                                            lineHeight: '1.7',
                                            letterSpacing: '0.01em',
                                            fontStyle: 'italic',
                                        }}>
                                            {block.text}
                                        </p>
                                    </motion.div>
                                );
                            }
                            if (block.type === 'quote') {
                                return (
                                    <motion.div
                                        key={i}
                                        variants={itemVariant}
                                        style={{
                                            margin: '36px 0',
                                            textAlign: 'center',
                                            padding: '28px 20px',
                                            borderRadius: '16px',
                                            background: `linear-gradient(135deg, ${accent.from}0c, ${accent.to}08)`,
                                        }}
                                    >
                                        <p style={{
                                            fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
                                            fontWeight: '800',
                                            color: accent.from,
                                            lineHeight: 1.35,
                                            letterSpacing: '-0.02em',
                                        }}>
                                            {block.text}
                                        </p>
                                    </motion.div>
                                );
                            }
                            /* default: paragraph */
                            return (
                                <motion.p
                                    key={i}
                                    variants={itemVariant}
                                    style={{
                                        fontSize: 'clamp(0.97rem, 1.5vw, 1.07rem)',
                                        color: '#475569',
                                        lineHeight: '1.85',
                                        fontWeight: '400',
                                        marginBottom: '22px',
                                    }}
                                >
                                    {block.text}
                                </motion.p>
                            );
                        })}

                        {/* Bottom close hint */}
                        <motion.div
                            variants={itemVariant}
                            style={{
                                marginTop: '48px',
                                paddingTop: '28px',
                                borderTop: `1px solid ${accent.from}10`,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                color: '#94a3b8',
                                fontSize: '0.8rem',
                            }}
                        >
                            <kbd style={{
                                background: '#f1f5f9',
                                border: '1px solid #e2e8f0',
                                borderRadius: '6px',
                                padding: '3px 8px',
                                fontFamily: 'monospace',
                                fontSize: '0.75rem',
                                color: '#475569',
                            }}>
                                ESC
                            </kbd>
                            <span>or click the arrow to return to solutions</span>
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>
        </>
    );
};

/* ══════════════════════════════════════════════════════════════════
   SOLUTION SECTION  –  scroll-hero card (one per product)
══════════════════════════════════════════════════════════════════ */
const SolutionSection = ({ item, index, total, onExplore }) => {
    const sectionRef = useRef(null);
    const imageRef = useRef(null);
    const isMobile = useIsMobile();
    const isTablet = useIsTablet();

    const isEven = index % 2 === 0;
    const Icon = iconMap[item.name] || Lightbulb;
    const accent = accentMap[item.name] || { from: '#0a517e', to: '#1197b9' };
    const fallback = fallbackGradients[item.name] || '';
    const paragraphs = teaserContent[item.name] || [item.description];

    const isInView = useInView(sectionRef, { once: false, margin: '-15% 0px -15% 0px' });

    const { scrollYProgress: sectionScroll } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });
    const imageY = useTransform(sectionScroll, [0, 1], ['-6%', '6%']);
    const textY = useTransform(sectionScroll, [0, 1], ['4%', '-4%']);

    const containerVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.11, delayChildren: 0.04 } },
    };
    const fadeUp = (delay = 0) => ({
        hidden: { opacity: 0, y: 32 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] } },
    });
    const accentLineV = {
        hidden: { scaleX: 0, opacity: 0 },
        visible: { scaleX: 1, opacity: 1, transition: { duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] } },
    };
    const imgV = {
        hidden: { opacity: 0, x: isEven ? 60 : -60, scale: 0.96 },
        visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.85, delay: 0.13, ease: [0.22, 1, 0.36, 1] } },
    };

    return (
        <section
            id={`solution-${index}`}
            ref={sectionRef}
            style={{
                minHeight: isMobile ? 'unset' : '100vh',
                height: isMobile ? 'auto' : undefined,
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                padding: isMobile ? '80px 0 64px' : isTablet ? '100px 0 80px' : '100px 0 80px',
                overflow: 'hidden',
                background: index % 2 === 0 ? '#ffffff' : '#f8fafc',
            }}
        >
            {/* background glow */}
            <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
                background: isEven
                    ? 'radial-gradient(ellipse at 80% 50%, rgba(17,151,185,0.06) 0%, transparent 65%)'
                    : 'radial-gradient(ellipse at 20% 50%, rgba(10,81,126,0.05) 0%, transparent 65%)',
            }} />

            {/* watermark number — hide on mobile to reduce clutter */}
            {!isMobile && (
                <div style={{
                    position: 'absolute',
                    bottom: '-0.05em',
                    [isEven ? 'right' : 'left']: '-0.02em',
                    fontSize: 'clamp(140px, 22vw, 280px)',
                    fontWeight: '900',
                    color: 'transparent',
                    WebkitTextStroke: '1px rgba(17,151,185,0.07)',
                    lineHeight: 1,
                    pointerEvents: 'none',
                    userSelect: 'none',
                    zIndex: 0,
                    letterSpacing: '-0.04em',
                }}>
                    {padNum(index + 1)}
                </div>
            )}

            {/* grid */}
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: isMobile ? '0 20px' : '0 clamp(24px, 5vw, 80px)',
                width: '100%',
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: isMobile ? '40px' : 'clamp(40px, 6vw, 96px)',
                alignItems: 'center',
                position: 'relative',
                zIndex: 1,
            }}>
                {/* TEXT COLUMN */}
                <motion.div
                    style={{ y: isMobile ? 0 : textY, order: isMobile ? 0 : (isEven ? 0 : 1) }}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                >
                    {/* eyebrow */}
                    <motion.div variants={fadeUp(0)} style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px', justifyContent: isMobile ? 'center' : 'flex-start' }}>
                        <div style={{
                            width: '40px', height: '40px', borderRadius: '12px', flexShrink: 0,
                            background: `linear-gradient(135deg, ${accent.from}18, ${accent.to}28)`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                            <Icon size={20} color={accent.from} strokeWidth={1.8} />
                        </div>
                        <span style={{
                            fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.18em',
                            textTransform: 'uppercase', color: accent.from,
                        }}>
                            PRODUCT &amp; SERVICE LINES &nbsp;·&nbsp; {padNum(index + 1)}/{padNum(total)}
                        </span>
                    </motion.div>

                    {/* heading */}
                    <motion.h2 variants={fadeUp(0.04)} style={{
                        fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: '800',
                        lineHeight: 1.1, letterSpacing: '-0.03em',
                        color: '#051e2e', marginBottom: '14px',
                        textAlign: isMobile ? 'center' : 'left',
                    }}>
                        {item.name}
                    </motion.h2>

                    {/* accent line */}
                    <motion.div variants={accentLineV} style={{
                        height: '3px', width: '56px',
                        background: `linear-gradient(90deg, ${accent.from}, ${accent.to})`,
                        borderRadius: '2px', marginBottom: '20px',
                        margin: isMobile ? '0 auto 20px' : undefined,
                        transformOrigin: 'left center',
                    }} />

                    {/* tagline */}
                    <motion.p variants={fadeUp(0.08)} style={{
                        fontSize: 'clamp(1rem, 1.6vw, 1.2rem)', fontStyle: 'italic',
                        color: accent.from, fontWeight: '500', marginBottom: '28px',
                        textAlign: isMobile ? 'center' : 'left',
                    }}>
                        {item.tagline}
                    </motion.p>

                    {/* teaser paragraphs */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                        {paragraphs.map((para, i) => (
                            <motion.p key={i} variants={fadeUp(0.1 + i * 0.06)} style={{
                                fontSize: 'clamp(0.9rem, 1.4vw, 1.08rem)',
                                color: '#475569', lineHeight: '1.8', fontWeight: '400',
                                textAlign: isMobile ? 'center' : 'left',
                            }}>
                                {para}
                            </motion.p>
                        ))}
                    </div>

                    {/* CTA */}
                    <motion.div variants={fadeUp(0.26)} style={{ display: 'flex', justifyContent: isMobile ? 'center' : 'flex-start' }}>
                        <motion.button
                            onClick={() => onExplore(item)}
                            whileHover={{ scale: 1.04, boxShadow: `0 14px 36px ${accent.from}32` }}
                            whileTap={{ scale: 0.97 }}
                            aria-label={`Explore ${item.name} in detail`}
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '10px',
                                padding: isMobile ? '14px 28px' : '14px 32px',
                                borderRadius: '100px',
                                background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                                color: '#fff', fontSize: '0.95rem', fontWeight: '600',
                                border: 'none', cursor: 'pointer', letterSpacing: '0.02em',
                                fontFamily: 'Inter, sans-serif',
                                boxShadow: `0 6px 22px ${accent.from}28`,
                                transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
                                minHeight: '48px',
                            }}
                        >
                            Explore Solution
                            <ArrowRight size={16} strokeWidth={2.5} />
                        </motion.button>
                    </motion.div>
                </motion.div>

                {/* IMAGE COLUMN */}
                <motion.div
                    variants={imgV}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    style={{ order: isMobile ? 1 : (isEven ? 1 : 0) }}
                >
                    <motion.div
                        ref={imageRef}
                        style={{
                            y: isMobile ? 0 : imageY,
                            borderRadius: '24px',
                            overflow: 'hidden',
                            aspectRatio: '4/3',
                            boxShadow: '0 24px 60px rgba(10,81,126,0.14), 0 4px 16px rgba(10,81,126,0.06)',
                            position: 'relative',
                        }}
                    >
                        {item.backgroundImage ? (
                            <img
                                src={item.backgroundImage}
                                alt={`${item.name} – ${item.tagline}`}
                                loading="lazy"
                                style={{
                                    width: '100%', height: '100%',
                                    objectFit: 'cover', display: 'block',
                                    transition: 'transform 0.6s ease',
                                }}
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    if (e.currentTarget.parentElement) {
                                        e.currentTarget.parentElement.style.background = fallback;
                                    }
                                }}
                            />
                        ) : (
                            <div style={{
                                width: '100%', height: '100%',
                                background: fallback,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <Icon size={80} color={accent.from} strokeWidth={1} style={{ opacity: 0.18 }} />
                            </div>
                        )}

                        {/* image overlay */}
                        <div style={{
                            position: 'absolute', inset: 0, pointerEvents: 'none',
                            background: `linear-gradient(135deg, ${accent.from}10 0%, transparent 60%)`,
                        }} />

                        {/* floating badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, y: 10 }}
                            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 10 }}
                            transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            style={{
                                position: 'absolute', bottom: '20px', left: '20px',
                                background: 'rgba(255,255,255,0.92)',
                                backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                                borderRadius: '14px', padding: '12px 18px',
                                display: 'flex', alignItems: 'center', gap: '10px',
                                boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                            }}
                        >
                            <div style={{
                                width: '32px', height: '32px', borderRadius: '8px', flexShrink: 0,
                                background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <Icon size={16} color="#fff" strokeWidth={2} />
                            </div>
                            <div>
                                <div style={{ fontSize: '0.72rem', fontWeight: '700', color: accent.from, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                                    {item.name}
                                </div>
                                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '400', marginTop: '1px' }}>
                                    {item.tagline}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>

            {/* scroll hint on first section */}
            {index === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.6 }}
                    style={{
                        position: 'absolute', bottom: '36px', left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                        color: '#0a517e', opacity: 0.45,
                    }}
                >
                    <span style={{ fontSize: '0.65rem', fontWeight: '600', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                        Scroll to explore
                    </span>
                    <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}>
                        <ChevronDown size={18} strokeWidth={2} />
                    </motion.div>
                </motion.div>
            )}
        </section>
    );
};

/* ══════════════════════════════════════════════════════════════════
   PROGRESS NAV  –  sticky right-side dot indicator
══════════════════════════════════════════════════════════════════ */
const ProgressNav = ({ items, activeIndex, panelOpen, visible }) => {
    /* hide when: panel open, on mobile, or user is outside the products section */
    return (
        <AnimatePresence>
            {visible && !panelOpen && (
                <motion.div
                    key="prognav"
                    className="product-dots"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
                    exit={{ opacity: 0, x: 16, transition: { duration: 0.25 } }}
                    style={{
                        position: 'fixed',
                        right: 'clamp(16px, 3vw, 36px)',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 100,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        alignItems: 'center',
                    }}
                >
                    {items.map((item, i) => {
                        const isActive = i === activeIndex;
                        const accent = accentMap[item.name] || { from: '#0a517e', to: '#1197b9' };
                        return (
                            <motion.button
                                key={i}
                                onClick={() => {
                                    const el = document.getElementById(`solution-${i}`);
                                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                }}
                                title={item.name}
                                aria-label={`Navigate to ${item.name}`}
                                animate={{
                                    scale: isActive ? 1 : 0.8,
                                    opacity: isActive ? 1 : 0.25,
                                    height: isActive ? '24px' : '6px',
                                }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                style={{
                                    width: '6px',
                                    borderRadius: '10px',
                                    background: isActive
                                        ? `linear-gradient(180deg, ${accent.from}, ${accent.to})`
                                        : 'rgba(10,81,126,0.3)',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: 0,
                                }}
                            />
                        );
                    })}
                </motion.div>
            )}
        </AnimatePresence>
    );
};

/* ══════════════════════════════════════════════════════════════════
   SECTION HEADER
══════════════════════════════════════════════════════════════════ */
const SectionHeader = ({ title }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

    return (
        <div ref={ref} style={{
            textAlign: 'center',
            padding: 'clamp(60px, 10vh, 120px) clamp(24px, 5vw, 80px) clamp(48px, 7vh, 80px)',
            background: '#ffffff',
            position: 'relative',
            overflow: 'hidden',
        }}>
            <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{
                    position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                    width: '80px', height: '3px',
                    background: 'linear-gradient(90deg, #0a517e, #1197b9)',
                    borderRadius: '2px', transformOrigin: 'center',
                }}
            />
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                style={{ fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#1197b9', marginBottom: '18px' }}
            >
                Product &amp; Service Lines
            </motion.p>
            <motion.h2
                initial={{ opacity: 0, y: 32 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.75, delay: 0.08 }}
                className="text-gradient"
                style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)', fontWeight: '800', lineHeight: 1.2, letterSpacing: '-0.025em', maxWidth: '720px', margin: '0 auto 20px' }}
            >
                {title}
            </motion.h2>
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: 0.18 }}
                style={{ color: '#64748b', fontSize: 'clamp(0.95rem, 1.4vw, 1.1rem)', maxWidth: '560px', margin: '0 auto', lineHeight: '1.7' }}
            >
                Scroll to explore our full suite of intelligent infrastructure solutions.
            </motion.p>
        </div>
    );
};

/* ══════════════════════════════════════════════════════════════════
   PRODUCTS  –  main export
══════════════════════════════════════════════════════════════════ */
const Products = ({ data }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedItem, setSelectedItem] = useState(null);
    const [savedScrollPos, setSavedScrollPos] = useState(0);
    const [navVisible, setNavVisible] = useState(false);
    const productsRef = useRef(null);

    /* open detail panel */
    const handleExplore = useCallback((item) => {
        setSavedScrollPos(window.scrollY);
        setSelectedItem(item);
        document.body.style.overflow = 'hidden';
    }, []);

    /* close detail panel */
    const handleClose = useCallback(() => {
        setSelectedItem(null);
        document.body.style.overflow = '';
        setTimeout(() => {
            window.scrollTo({ top: savedScrollPos, behavior: 'instant' });
        }, 60);
    }, [savedScrollPos]);

    /* show dot nav ONLY while #products is intersecting the viewport */
    useEffect(() => {
        const el = productsRef.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([entry]) => setNavVisible(entry.isIntersecting),
            { threshold: 0.05 }   /* appears as soon as 5% of #products is visible */
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

    /* track which individual solution section is centred */
    useEffect(() => {
        if (!data?.items) return;
        const observers = data.items.map((_, i) => {
            const el = document.getElementById(`solution-${i}`);
            if (!el) return null;
            const obs = new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setActiveIndex(i); },
                { threshold: 0.4 }
            );
            obs.observe(el);
            return obs;
        });
        return () => observers.forEach((obs) => obs?.disconnect());
    }, [data]);

    if (!data?.items) return null;

    return (
        <>
            <div id="products" ref={productsRef}>
                <SectionHeader title={data.title} />
                {data.items.map((item, index) => (
                    <SolutionSection
                        key={item.name}
                        item={item}
                        index={index}
                        total={data.items.length}
                        onExplore={handleExplore}
                    />
                ))}
            </div>

            {/* Sticky progress nav – only visible inside Products section */}
            <ProgressNav
                items={data.items}
                activeIndex={activeIndex}
                panelOpen={!!selectedItem}
                visible={navVisible}
            />

            {/* Detail panel portal-like overlay */}
            <AnimatePresence mode="wait">
                {selectedItem && (
                    <DetailPanel
                        key={selectedItem.name}
                        item={selectedItem}
                        onClose={handleClose}
                    />
                )}
            </AnimatePresence>
        </>
    );
};

export default Products;
