import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Advantage = ({ data }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.2 });

    const fadeLeft = {
        hidden: { opacity: 0, x: -60 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    const fadeRight = {
        hidden: { opacity: 0, x: 60 },
        visible: (i) => ({
            opacity: 1,
            x: 0,
            transition: { delay: 0.2 + i * 0.15, duration: 0.6, ease: "easeOut" }
        })
    };

    return (
        <section
            id="advantage"
            ref={ref}
            style={{
                padding: '120px 0',
                background: 'var(--bg-secondary)',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '80px', alignItems: 'center' }}>

                {/* Left Side - slide from left */}
                <motion.div
                    variants={fadeLeft}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    <h2 className="text-gradient" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: '800', marginBottom: '32px', lineHeight: 1.1 }}>
                        {data.title}
                    </h2>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '500px' }}>
                        Transforming infrastructure with intelligent orchestration.
                    </p>
                </motion.div>

                {/* Right Side - items slide from right, staggered */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    {data.items.map((item, index) => (
                        <motion.div
                            key={index}
                            custom={index}
                            variants={fadeRight}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            whileHover={{ x: 10, scale: 1.02, backgroundColor: 'rgba(255,255,255,0.9)' }}
                            style={{
                                padding: '32px',
                                borderRadius: '16px',
                                background: 'var(--card-bg)',
                                borderLeft: '4px solid var(--accent-primary)',
                                backdropFilter: 'blur(10px)',
                                boxShadow: 'var(--shadow-soft)',
                                cursor: 'default'
                            }}
                        >
                            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '8px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                {item.title}
                                <ArrowRight size={20} color="var(--accent-secondary)" style={{ opacity: 0.7 }} />
                            </h3>
                            <p style={{ lineHeight: '1.6', color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Advantage;
