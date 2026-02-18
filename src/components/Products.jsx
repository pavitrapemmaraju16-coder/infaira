import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Lightbulb, Eye, Layers, Monitor, Leaf, Wrench } from 'lucide-react';

const iconMap = {
    'InfAIra Advisory': Lightbulb,
    'InfAIra CVS': Eye,
    'InfAIra Twin': Layers,
    'InfAIra Command': Monitor,
    'InfAIra Sustain': Leaf,
    'InfAIra Ops': Wrench
};

const CARD_WIDTH = 550;
const CARD_GAP = 50; // Increased gap for better visual separation

const ProductCard = ({ item, index, scrollYProgress, totalCards }) => {
    const Icon = iconMap[item.name] || Lightbulb;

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
                justifyContent: 'center',
                padding: '60px',
                position: 'relative',
                overflow: 'hidden',
                scale,
                opacity: cardOpacity,
                willChange: 'transform, opacity, box-shadow'
            }}
        >
            <div
                style={{
                    background: '#f8fafc',
                    width: '72px',
                    height: '72px',
                    borderRadius: '22px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '40px',
                    boxShadow: '0 8px 20px rgba(10, 81, 126, 0.04)',
                }}
            >
                <Icon size={32} color="#1197b9" strokeWidth={2} />
            </div>

            <h3 style={{ fontSize: '2.1rem', fontWeight: '800', marginBottom: '14px', color: '#0a517e', letterSpacing: '-0.01em' }}>
                {item.name}
            </h3>

            <h4 style={{ fontSize: '0.85rem', fontWeight: '700', marginBottom: '28px', color: '#1197b9', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                {item.tagline}
            </h4>

            <p style={{ lineHeight: '1.8', color: '#475569', fontSize: '1.15rem', fontWeight: '450' }}>
                {item.description}
            </p>

            <motion.div style={{
                position: 'absolute',
                bottom: '0',
                left: '60px',
                right: '60px',
                height: '5px',
                background: '#0a517e',
                borderRadius: '2.5px 2.5px 0 0',
                scaleX: detailScaleX,
                opacity: detailOpacity,
                transformOrigin: 'center'
            }} />
        </motion.div>
    );
};

const Products = ({ data }) => {
    const targetRef = useRef(null);
    const totalCards = data?.items?.length || 0;
    const scrollDistance = (totalCards - 1) * (CARD_WIDTH + CARD_GAP);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"]
    });

    // Vertical scroll maps to horizontal translation
    const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

    if (!data || !data.items) return null;

    return (
        <section
            id="products"
            ref={targetRef}
            style={{
                // Recalibrated height to ensure the transition is smooth and timed well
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
                    overflow: 'hidden'
                }}
            >
                {/* Simplified Header */}
                <div style={{ position: 'absolute', top: '10vh', left: 0, right: 0, textAlign: 'center', zIndex: 10 }}>
                    <h2 className="text-gradient" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: '800', marginBottom: '12px' }}>
                        {data.title}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontWeight: '500', opacity: 0.6, fontSize: '1rem' }}>
                        Scroll to explore our solutions
                    </p>
                </div>

                <div style={{ position: 'relative', width: '100%' }}>
                    <motion.div
                        style={{
                            x,
                            display: 'flex',
                            gap: `${CARD_GAP}px`,
                            paddingLeft: `calc(50vw - ${CARD_WIDTH / 2}px)`,
                            paddingRight: `calc(50vw - ${CARD_WIDTH / 2}px)`,
                            alignItems: 'center',
                            willChange: 'transform'
                        }}
                    >
                        {data.items.map((item, index) => (
                            <ProductCard
                                key={index}
                                item={item}
                                index={index}
                                scrollYProgress={scrollYProgress}
                                totalCards={totalCards}
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Progress Bar and Indicator */}
                <div style={{
                    position: 'absolute',
                    bottom: '10vh',
                    left: 0,
                    right: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '24px'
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
