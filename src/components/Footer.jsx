import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Footer = ({ data }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.3 });

    const fadeUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <footer
            ref={ref}
            style={{
                background: 'var(--bg-secondary)',
                color: 'var(--text-secondary)',
                padding: '80px 0',
                borderTop: '1px solid rgba(17, 151, 185, 0.05)'
            }}
        >
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px', textAlign: 'center' }}>
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    style={{ opacity: 0.8, fontSize: '0.9rem', maxWidth: '600px', lineHeight: '1.6' }}
                >
                    {data.address}
                </motion.p>
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    style={{ fontWeight: '600', fontSize: '0.9rem', letterSpacing: '0.02em', opacity: 0.6 }}
                >
                    {data.copyright}
                </motion.p>
            </div>
        </footer>
    );
};

export default Footer;
