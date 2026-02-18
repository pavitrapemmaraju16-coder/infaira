import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const Hero = ({ data }) => {
    const { title, subtitle, cta } = data;
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.3 });

    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 150]);
    const fadeOut = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

    const wordAnimation = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" }
        })
    };

    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <section
            ref={ref}
            style={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <motion.div
                className="container"
                style={{
                    textAlign: 'center',
                    zIndex: 1,
                    maxWidth: '1000px',
                    y: parallaxY,
                    opacity: fadeOut
                }}
            >
                <h1
                    style={{
                        fontSize: 'clamp(3rem, 5vw, 4.5rem)',
                        fontWeight: '800',
                        marginBottom: '32px',
                        lineHeight: 1.1,
                        letterSpacing: '-0.02em',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: '0.25em'
                    }}
                >
                    {title.split(" ").map((word, i) => (
                        <motion.span
                            key={i}
                            custom={i}
                            variants={wordAnimation}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            className="text-gradient"
                        >
                            {word}
                        </motion.span>
                    ))}
                </h1>

                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    style={{
                        fontSize: 'clamp(1.125rem, 1.5vw, 1.35rem)',
                        maxWidth: '750px',
                        margin: '0 auto 48px',
                        color: 'var(--text-secondary)',
                        fontWeight: '400'
                    }}
                >
                    {subtitle}
                </motion.p>

                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}
                >
                    <motion.a
                        href="#contact"
                        whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(17, 151, 185, 0.25)' }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            padding: '16px 40px',
                            background: 'var(--accent-primary)',
                            color: 'white',
                            borderRadius: '50px',
                            fontWeight: '600',
                            textDecoration: 'none',
                            boxShadow: 'var(--shadow-soft)'
                        }}
                    >
                        {cta.primary}
                    </motion.a>

                    <motion.a
                        href="#about"
                        whileHover={{ y: -5, borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)' }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            padding: '16px 40px',
                            background: 'transparent',
                            color: 'var(--text-primary)',
                            border: '1px solid rgba(0,0,0,0.1)',
                            borderRadius: '50px',
                            fontWeight: '600',
                            textDecoration: 'none'
                        }}
                    >
                        {cta.secondary}
                    </motion.a>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
