import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Purpose = ({ data }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.2 });

    const fadeUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    const cardVariant = {
        hidden: { opacity: 0, y: 60, scale: 0.95 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" }
        })
    };

    return (
        <section
            id="purpose"
            ref={ref}
            className="section-padding"
            style={{
                background: 'var(--bg-secondary)',
                position: 'relative'
            }}
        >
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <motion.h2
                        variants={fadeUp}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        className="text-gradient"
                        style={{
                            fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                            fontWeight: '700',
                            marginBottom: '24px'
                        }}
                    >
                        {data.title}
                    </motion.h2>
                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        style={{
                            fontSize: '1.25rem',
                            color: 'var(--text-secondary)',
                            maxWidth: '800px',
                            margin: '0 auto',
                            lineHeight: 1.6
                        }}
                    >
                        {data.subtitle}
                    </motion.p>
                </div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '40px'
                    }}
                >
                    {data.cards.map((card, index) => (
                        <motion.div
                            key={index}
                            custom={index}
                            variants={cardVariant}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            whileHover={{
                                y: -15,
                                boxShadow: 'var(--shadow-hover)',
                                backgroundColor: 'rgba(255, 255, 255, 1)'
                            }}
                            style={{
                                background: 'var(--card-bg)',
                                borderRadius: '24px',
                                padding: '40px',
                                border: '1px solid var(--card-border)',
                                backdropFilter: 'blur(10px)',
                                boxShadow: 'var(--shadow-soft)',
                                textAlign: 'left',
                                cursor: 'default'
                            }}
                        >
                            <h3 style={{ fontSize: '1.75rem', fontWeight: '600', marginBottom: '16px', color: 'var(--text-primary)' }}>
                                {card.title}
                            </h3>
                            <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
                                {card.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Purpose;
