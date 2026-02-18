import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Cta = ({ data }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.3 });

    const fadeUp = {
        hidden: { opacity: 0, y: 40, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <section
            id="contact"
            ref={ref}
            style={{
                padding: '160px 0',
                background: 'linear-gradient(135deg, rgba(17, 151, 185, 0.05) 0%, rgba(22, 163, 174, 0.1) 100%)',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Background Pulse */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '800px',
                    height: '800px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(17, 151, 185, 0.05) 0%, transparent 60%)',
                    zIndex: 0
                }}
            />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <motion.h2
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="text-gradient"
                    style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: '800', marginBottom: '32px' }}
                >
                    {data.title}
                </motion.h2>

                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    style={{ fontSize: '1.5rem', marginBottom: '56px', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto 56px' }}
                >
                    {data.subtitle}
                </motion.p>

                <motion.a
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    href={`mailto:${data.email}`}
                    whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(17, 151, 185, 0.3)' }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        display: 'inline-block',
                        padding: '24px 64px',
                        background: 'var(--accent-primary)',
                        color: 'white',
                        borderRadius: '50px',
                        fontWeight: '700',
                        textDecoration: 'none',
                        fontSize: '1.25rem',
                        boxShadow: '0 10px 30px rgba(17, 151, 185, 0.2)'
                    }}
                >
                    Start the Conversation
                </motion.a>
            </div>
        </section>
    );
};

export default Cta;
