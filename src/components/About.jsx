import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const About = ({ data }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.3 });

    const fadeUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <section
            id="about"
            ref={ref}
            className="section-padding"
            style={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--bg-primary)',
            }}
        >
            <div className="container" style={{ textAlign: 'center', maxWidth: '900px' }}>
                <motion.h2
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="text-gradient"
                    style={{
                        fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                        fontWeight: '700',
                        marginBottom: '48px',
                        lineHeight: 1.2
                    }}
                >
                    {data.title}
                </motion.h2>

                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    style={{
                        fontSize: 'clamp(1.125rem, 1.5vw, 1.35rem)',
                        lineHeight: '1.8',
                        color: 'var(--text-secondary)',
                        fontWeight: '300'
                    }}
                >
                    {data.description}
                </motion.p>
            </div>
        </section>
    );
};

export default About;
