import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Lightbulb, Eye, Layers, Monitor, Leaf, Wrench, X, ArrowLeft } from 'lucide-react';

const iconMap = {
    'InfAIra Advisory': Lightbulb,
    'InfAIra CVS': Eye,
    'InfAIra Twin': Layers,
    'InfAIra Command': Monitor,
    'InfAIra Sustain': Leaf,
    'InfAIra Ops': Wrench
};

const detailedContent = {
    'InfAIra Advisory': {
        title: 'InfAIra Advisory',
        tagline: 'Designing the Future, Intelligently',
        content: [
            'Every transformation begins with insight. InfAIra Advisory helps organisations move confidently from ambition to execution — aligning sustainability, digital readiness, and AI-driven performance.',
            'We partner with developers, city agencies, and asset owners to build AI-ready masterplans — where every investment, process, and policy decision contributes to measurable sustainability and operational excellence.',
            'Our consultants combine decades of domain expertise with cutting-edge analytics to translate complex data into clear strategies.',
            'From smart-city playbooks to ESG-aligned infrastructure roadmaps, InfAIra Advisory sets the foundation for intelligent, compliant, and future-proof operations.',
            'Providing recommendations to the city and municipality in developing and implementing smart city strategies and initiatives that leverage digital technologies, data, and connectivity to improve quality of life for citizens, enhance environmental sustainability, and optimise resource utilization.',
            'Our impact: clarity in direction, confidence in compliance, and continuity in value — from strategy to sensors, from planning to performance.'
        ]
    },
    'InfAIra CVS': {
        title: 'InfAIra CVS',
        tagline: 'Vision That Thinks',
        content: [
            'Imagine a city or building that can see, understand, and act. InfAIra CVS brings computer vision to life — transforming everyday camera feeds into actionable intelligence for safer, smarter environments.',
            'By applying deep learning to visual data, CVS detects anomalies, monitors occupancy, identifies risks, and ensures compliance — all in real time. It learns patterns of movement and behaviour to anticipate issues before they become incidents.',
            'Seamlessly integrated with InfAIra Command and InfAIra Ops, the platform extends human capability — automating alerts, triggering responses, and improving service quality.',
            'InfAIra CVS turns vision into vigilance — empowering cities, campuses, and workplaces to stay secure, efficient, and responsive at every moment.'
        ]
    },
    'InfAIra Twin': {
        title: 'InfAIra Twin',
        tagline: 'The Living Digital Twin',
        content: [
            'The physical world is dynamic. Your digital model should be too. InfAIra Twin creates a living, breathing mirror of your assets — connecting 3D models, BIM, IoT, and AI into one intuitive platform that evolves as your environment changes.',
            'The platform provides comprehensive integration layers, middleware orchestration, real-time monitoring and control, and advanced 2D/3D digital twin visualization capabilities. Whether you\'re managing a high-rise, a campus, or an entire city, InfAIra Twin lets you see what\'s happening, why it\'s happening, and what will happen next.',
            'By weaving together data from sensors, meters, and workflows, it enables predictive maintenance, energy optimisation, and seamless collaboration across disciplines.',
            'InfAIra Twin turns information into intelligence — and intelligence into foresight.'
        ]
    },
    'InfAIra Command': {
        title: 'InfAIra Command',
        tagline: 'Orchestrating the Intelligent Enterprise',
        content: [
            'Modern infrastructure runs on complexity — countless systems working in parallel. InfAIra Command brings it all together: a unified command-and-control environment that transforms operations into orchestration.',
            'From security and energy to maintenance and sustainability, Command provides real-time situational awareness and decision support. Visual dashboards, live maps, and intelligent alerts allow operators to respond instantly, collaborate effectively, and plan proactively.',
            'Backed by AI and digital-twin intelligence, Command is more than a control centre — it\'s the heart of your connected enterprise.',
            'See everything. Know more. Act faster. That\'s InfAIra Command.'
        ]
    },
    'InfAIra Sustain': {
        title: 'InfAIra Sustain',
        tagline: 'Measuring What Matters',
        content: [
            'Sustainability is no longer a report — it\'s a responsibility. InfAIra Sustain gives organisations the power to track, optimise, and communicate their ESG performance in real time.',
            'By connecting meters, sensors, and systems, Sustain transforms raw environmental data into meaningful insight. Energy, water, carbon, and waste indicators are continuously monitored and reported in alignment with Green Mark, GRESB, and global ESG standards.',
            'The platform provides comprehensive dashboards and reporting tools to support your certification journey. AI-driven analytics forecast consumption, highlight inefficiencies, and recommend corrective action — helping clients meet net-zero goals without compromising cost or comfort.',
            'Note: ESG certification consultancy and audit services are available separately to complement the platform.',
            'InfAIra Sustain makes sustainability visible — proving that performance and responsibility can grow together.'
        ]
    },
    'InfAIra Ops': {
        title: 'InfAIra Ops',
        tagline: 'Smart FM. Smarter Outcomes.',
        content: [
            'Operational excellence is not about doing more — it\'s about doing better. InfAIra Ops redefines Facility Management through predictive intelligence and outcome-based service delivery.',
            'Powered by AI/ML and digital-twin analytics, InfAIra Ops transforms maintenance from routine to responsive. It continuously monitors asset health, detects anomalies, predicts failures, and recommends the most efficient interventions.',
            'Whether managing a single building or a global portfolio, InfAIra Ops helps you run leaner, greener, and more reliably than ever before.',
            'The result: lower costs, reduced downtime, extended equipment life, and improved occupant satisfaction — all validated by live performance data.'
        ]
    }
};

const CARD_WIDTH = 550;
const CARD_GAP = 50; // Increased gap for better visual separation

// Full-Screen Modal Component
const FullScreenModal = ({ item, isOpen, onClose }) => {
    if (!item) return null;
    
    const content = detailedContent[item.name];
    const Icon = iconMap[item.name] || Lightbulb;

    if (!content) return null;

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleEsc);
            
            return () => {
                window.removeEventListener('keydown', handleEsc);
            };
        } else {
            // Ensure overflow is reset when modal closes
            document.body.style.overflow = '';
            return undefined;
        }
    }, [isOpen, onClose]);
    
    // Cleanup on unmount
    useEffect(() => {
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={onClose}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0, 0, 0, 0.4)',
                        backdropFilter: 'blur(8px)',
                        zIndex: 1000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '40px 20px'
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            background: 'white',
                            borderRadius: '32px',
                            padding: '60px 80px',
                            maxWidth: '900px',
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            position: 'relative',
                            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
                        }}
                    >
                        {/* Back Button */}
                        <motion.button
                            onClick={onClose}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                position: 'absolute',
                                top: '40px',
                                left: '40px',
                                background: 'rgba(10, 81, 126, 0.08)',
                                border: 'none',
                                borderRadius: '50%',
                                width: '44px',
                                height: '44px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <ArrowLeft size={20} color="#0a517e" />
                        </motion.button>

                        {/* Icon */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.4 }}
                            style={{
                                background: '#f8fafc',
                                width: '80px',
                                height: '80px',
                                borderRadius: '28px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '40px',
                                boxShadow: '0 8px 20px rgba(10, 81, 126, 0.08)'
                            }}
                        >
                            <Icon size={40} color="#1197b9" strokeWidth={1.5} />
                        </motion.div>

                        {/* Title */}
                        <motion.h2
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15, duration: 0.4 }}
                            style={{
                                fontSize: '3rem',
                                fontWeight: '800',
                                color: '#0a517e',
                                marginBottom: '16px',
                                lineHeight: 1.2,
                                letterSpacing: '-0.02em'
                            }}
                        >
                            {content.title}
                        </motion.h2>

                        {/* Tagline */}
                        <motion.h3
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.4 }}
                            style={{
                                fontSize: '1.1rem',
                                fontWeight: '700',
                                color: '#1197b9',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                marginBottom: '48px',
                                opacity: 0.9
                            }}
                        >
                            {content.tagline}
                        </motion.h3>

                        {/* Divider */}
                        <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: '60px' }}
                            transition={{ delay: 0.25, duration: 0.5 }}
                            style={{
                                height: '3px',
                                background: 'linear-gradient(90deg, #1197b9, rgba(17, 151, 185, 0))',
                                marginBottom: '40px',
                                borderRadius: '2px'
                            }}
                        />

                        {/* Content */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '24px'
                            }}
                        >
                            {content.content.map((paragraph, index) => (
                                <motion.p
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 + index * 0.05, duration: 0.4 }}
                                    style={{
                                        color: '#475569',
                                        fontSize: '1.1rem',
                                        lineHeight: '1.8',
                                        fontWeight: '400',
                                        letterSpacing: '0.3px'
                                    }}
                                >
                                    {paragraph}
                                </motion.p>
                            ))}
                        </motion.div>

                        {/* Footer Note */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.4 }}
                            style={{
                                marginTop: '48px',
                                padding: '24px 0',
                                borderTop: '1px solid rgba(10, 81, 126, 0.08)',
                                fontSize: '0.95rem',
                                color: '#0a517e',
                                opacity: 0.7,
                                lineHeight: '1.6'
                            }}
                        >
                            Press <kbd style={{ background: '#f0f0f0', padding: '2px 6px', borderRadius: '4px', fontFamily: 'monospace', fontSize: '0.85rem' }}>ESC</kbd> or click the arrow to return to the solutions
                        </motion.div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const ProductCard = ({ item, index, scrollYProgress, totalCards, onExpand, isActive }) => {
    const Icon = iconMap[item.name] || Lightbulb;

    const handleFullScreenOpen = () => {
        onExpand(item);
    };

    // SCROLL CALIBRATION:
    // Each card's center point is at its relative index
    const peakPos = totalCards > 1 ? index / (totalCards - 1) : 0.5;
    const rangeSize = 0.15; // Range for animation

    // Function-based transforms handle all cards uniformly without clamping issues
    const scale = useTransform(scrollYProgress, (latest) => {
        const distance = Math.abs(latest - peakPos);
        if (distance > rangeSize) return 0.9;
        const normalized = 1 - (distance / rangeSize);
        return 0.9 + normalized * 0.15; // Range from 0.9 to 1.05
    });

    const cardOpacity = useTransform(scrollYProgress, (latest) => {
        const distance = Math.abs(latest - peakPos);
        if (distance > rangeSize) return 0.35;
        const normalized = 1 - (distance / rangeSize);
        return 0.35 + normalized * 0.65; // Range from 0.35 to 1
    });

    // Premium shadow that intensifies when the card is active
    const shadow = useTransform(scrollYProgress, (latest) => {
        const distance = Math.abs(latest - peakPos);
        if (distance > rangeSize) {
            return '0 10px 30px rgba(0, 0, 0, 0.02)';
        }
        const normalized = 1 - (distance / rangeSize);
        const strength = normalized * 0.16;
        return `0 ${10 + strength * 30}px ${30 + strength * 50}px rgba(10, 81, 126, ${0.02 + strength})`;
    });

    const border = useTransform(scrollYProgress, (latest) => {
        const distance = Math.abs(latest - peakPos);
        if (distance > rangeSize) {
            return '1px solid rgba(10, 81, 126, 0.04)';
        }
        const normalized = 1 - (distance / rangeSize);
        const opacity = 0.04 + normalized * 0.16;
        return `1px solid rgba(10, 81, 126, ${opacity})`;
    });

    const detailScaleX = useTransform(scrollYProgress, (latest) => {
        const distance = Math.abs(latest - peakPos);
        if (distance > rangeSize) return 0;
        return 1 - (distance / rangeSize);
    });

    const detailOpacity = useTransform(scrollYProgress, (latest) => {
        const distance = Math.abs(latest - peakPos);
        if (distance > rangeSize) return 0;
        return 1 - (distance / rangeSize);
    });

    return (
        <motion.div
            animate={isActive ? { 
                boxShadow: '0 0px 0px rgba(17, 151, 185, 0), 0 20px 50px rgba(17, 151, 185, 0.15)',
                borderColor: 'rgba(17, 151, 185, 0.2)'
            } : {}}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            style={{
                flexShrink: 0,
                width: `${CARD_WIDTH}px`,
                minHeight: '480px',
                background: 'white',
                borderRadius: '40px',
                border: border,
                boxShadow: shadow,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                padding: '52px 48px',
                position: 'relative',
                overflow: 'hidden',
                scale,
                opacity: cardOpacity,
                willChange: 'transform, opacity, box-shadow',
                transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
        >
            {/* Icon Container with Hover & Click Interaction */}
            <motion.div
                onClick={handleFullScreenOpen}
                whileHover={{ scale: 1.15, y: -8 }}
                whileTap={{ scale: 0.95 }}
                style={{
                    background: '#f8fafc',
                    width: '72px',
                    height: '72px',
                    borderRadius: '22px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '36px',
                    boxShadow: '0 8px 20px rgba(10, 81, 126, 0.04)',
                    cursor: 'pointer',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    flexShrink: 0
                }}
            >
                <Icon size={32} color="#1197b9" strokeWidth={2} />
            </motion.div>

            {/* Title */}
            <h3 style={{ fontSize: '1.85rem', fontWeight: '800', marginBottom: '8px', color: '#0a517e', letterSpacing: '-0.01em', lineHeight: 1.2 }}>
                {item.name}
            </h3>

            {/* Tagline */}
            <h4 style={{ fontSize: '0.8rem', fontWeight: '700', marginBottom: '24px', color: '#1197b9', letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.9 }}>
                {item.tagline}
            </h4>

            {/* Description - Always Visible */}
            <motion.p 
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                style={{ 
                    lineHeight: '1.7', 
                    color: '#475569', 
                    fontSize: '1.05rem', 
                    fontWeight: '450',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    opacity: 0.95
                }}
            >
                {item.description}
            </motion.p>

            {/* CTA Text */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                style={{
                    marginTop: '28px',
                    fontSize: '0.95rem',
                    color: '#1197b9',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    opacity: 0.8
                }}
            >
                Click icon to explore →
            </motion.div>

            {/* Detail Bar */}
            <motion.div style={{
                position: 'absolute',
                bottom: '0',
                left: '48px',
                right: '48px',
                height: '4px',
                background: '#0a517e',
                borderRadius: '2px 2px 0 0',
                scaleX: detailScaleX,
                opacity: detailOpacity,
                transformOrigin: 'center',
                transition: 'all 0.4s ease',
                pointerEvents: 'none'
            }} />
        </motion.div>
    );
};

const Products = ({ data }) => {
    const targetRef = useRef(null);
    const [selectedItem, setSelectedItem] = useState(null);
    const [savedScrollPosition, setSavedScrollPosition] = useState(0);
    const [activeCardIndex, setActiveCardIndex] = useState(null);
    const totalCards = data?.items?.length || 0;
    const scrollDistance = (totalCards - 1) * (CARD_WIDTH + CARD_GAP);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"]
    });

    // Vertical scroll maps to horizontal translation
    const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

    // Handle opening full-screen modal
    const handleExpandCard = (item) => {
        // Save current scroll position
        setSavedScrollPosition(window.scrollY);
        
        // Find the index of the selected item
        const index = data.items.findIndex(i => i.name === item.name);
        setActiveCardIndex(index);
        
        // Open modal
        setSelectedItem(item);
    };

    // Handle closing full-screen modal
    const handleCloseModal = () => {
        setSelectedItem(null);
        
        // Restore body overflow immediately
        document.body.style.overflow = '';
        
        // Smooth scroll back to Products section with delay for animation to complete
        setTimeout(() => {
            window.scrollTo({
                top: savedScrollPosition,
                behavior: 'smooth'
            });
        }, 300);
    };

    if (!data || !data.items) return null;

    return (
        <>
            <section
                id="products"
                ref={targetRef}
                style={{
                    height: `${totalCards * 100}vh`,
                    position: 'relative',
                    background: 'var(--bg-primary)',
                    margin: 0,
                    padding: 0
                }}
            >
                <div
                    style={{
                        position: 'sticky',
                        top: 0,
                        height: '100vh',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'stretch',
                        overflow: 'visible',
                        paddingTop: '0',
                        paddingBottom: '0',
                        pointerEvents: 'auto'
                    }}
                >
                    {/* Simplified Header */}
                    <div style={{ position: 'absolute', top: '-2vh', left: 0, right: 0, textAlign: 'center', zIndex: 10, maxWidth: '100%', paddingLeft: '24px', paddingRight: '24px' }}>
                        <div style={{ maxWidth: '900px', marginLeft: 'auto', marginRight: 'auto' }}>
                            <h2 className="text-gradient" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: '800', marginBottom: '16px', lineHeight: 1.2 }}>
                                {data.title}
                            </h2>
                            <p style={{ color: 'var(--text-secondary)', fontWeight: '500', opacity: 0.65, fontSize: '1.05rem', letterSpacing: '0.3px' }}>
                                Click any solution to explore its full story
                            </p>
                        </div>
                    </div>

                    <div style={{ position: 'relative', width: '100%', flex: 1, display: 'flex', alignItems: 'center', minHeight: 'calc(100vh - 200px)', overflow: 'hidden' }}>
                        <motion.div
                            style={{
                                x,
                                display: 'flex',
                                gap: `${CARD_GAP}px`,
                                paddingLeft: `calc(50vw - ${CARD_WIDTH / 2}px)`,
                                paddingRight: `calc(50vw - ${CARD_WIDTH / 2}px)`,
                                alignItems: 'center',
                                willChange: 'transform',
                                paddingTop: '0px',
                                paddingBottom: '0px'
                            }}
                        >
                            {data.items.map((item, index) => (
                                <ProductCard
                                    key={index}
                                    item={item}
                                    index={index}
                                    scrollYProgress={scrollYProgress}
                                    totalCards={totalCards}
                                    onExpand={handleExpandCard}
                                    isActive={activeCardIndex === index && !selectedItem}
                                />
                            ))}
                        </motion.div>
                    </div>

                    {/* Progress Bar and Indicator */}
                    <div style={{
                        position: 'absolute',
                        bottom: '8vh',
                        left: 0,
                        right: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '20px'
                    }}>
                        <div style={{
                            width: '260px',
                            height: '3px',
                            background: 'rgba(10, 81, 126, 0.08)',
                            borderRadius: '10px',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <motion.div
                                style={{
                                    position: 'absolute',
                                    left: 0,
                                    top: 0,
                                    bottom: 0,
                                    width: '100%',
                                    background: '#0a517e',
                                    scaleX: scrollYProgress,
                                    transformOrigin: 'left'
                                }}
                            />
                        </div>
                        <CardCounter scrollYProgress={scrollYProgress} totalCards={totalCards} />
                    </div>
                </div>
            </section>

            {/* Full-Screen Modal */}
            <FullScreenModal 
                item={selectedItem} 
                isOpen={!!selectedItem} 
                onClose={handleCloseModal}
            />
        </>
    );
};

const CardCounter = ({ scrollYProgress, totalCards }) => {
    const [current, setCurrent] = useState(1);

    // Sync the counter perfectly with the horizontal movement
    useMotionValueEvent(scrollYProgress, "change", (v) => {
        const exactIndex = v * (totalCards - 1);
        const currentIndex = Math.round(exactIndex) + 1;

        // Ensure index stays within 1 and totalCards
        const clampedIndex = Math.max(1, Math.min(currentIndex, totalCards));

        if (clampedIndex !== current) {
            setCurrent(clampedIndex);
        }
    });

    return (
        <div style={{
            fontSize: '0.95rem',
            color: '#0a517e',
            fontWeight: '700',
            opacity: 0.6,
            fontVariantNumeric: 'tabular-nums'
        }}>
            {current} <span style={{ opacity: 0.4, fontWeight: '400', margin: '0 4px' }}>/</span> {totalCards}
        </div>
    );
};

export default Products;
