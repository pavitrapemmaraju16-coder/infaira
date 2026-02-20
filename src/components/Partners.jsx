import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/* ── partner data ─────────────────────────────────────── */
const PARTNERS = [
    {
        name: 'Dell',
        logo: '/images/dell.png',
        url: 'https://www.dell.com',
        glow: '30, 111, 191',      /* Dell blue */
    },
    {
        name: 'Bosch',
        logo: '/images/bosch.png',
        url: 'https://www.bosch.com',
        glow: '234, 0, 16',        /* Bosch red */
    },
    {
        name: 'IPRO',
        logo: '/images/ipro.png',
        url: 'https://i-pro.com/products_and_solutions/en/surveillance',
        glow: '17, 151, 185',      /* brand cyan */
    },
];

/* ── single logo card ─────────────────────────────────── */
const LogoCard = ({ partner, delay }) => {
    return (
        <motion.a
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 28, scale: 0.93 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
            whileHover="hovered"
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '14px',
                textDecoration: 'none',
                cursor: 'pointer',
                position: 'relative',
                padding: '28px 24px',
            }}
        >
            {/* glow halo behind logo */}
            <motion.div
                variants={{
                    hovered: {
                        opacity: 1,
                        scale: 1.25,
                        transition: { duration: 0.4 },
                    },
                }}
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%,-50%)',
                    width: '120px',
                    height: '80px',
                    borderRadius: '50%',
                    background: `radial-gradient(ellipse, rgba(${partner.glow}, 0.22) 0%, transparent 70%)`,
                    filter: 'blur(14px)',
                    opacity: 0,
                    pointerEvents: 'none',
                    zIndex: 0,
                    transition: 'opacity 0.4s ease',
                }}
            />

            {/* logo image */}
            <motion.div
                variants={{
                    hovered: { scale: 1.07, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
                }}
                style={{
                    position: 'relative',
                    zIndex: 1,
                    width: '120px',
                    height: '56px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <motion.img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    loading="lazy"
                    variants={{
                        /* desaturated at rest, full colour on hover */
                        hovered: {
                            filter: 'grayscale(0%) brightness(1)',
                            transition: { duration: 0.35 },
                        },
                    }}
                    style={{
                        maxWidth: '110px',
                        maxHeight: '52px',
                        objectFit: 'contain',
                        filter: 'none',
                        transition: 'filter 0.35s ease',
                        display: 'block',
                    }}
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
            </motion.div>

            {/* label */}
            <motion.span
                variants={{
                    hovered: {
                        color: `rgb(${partner.glow})`,
                        transition: { duration: 0.3 },
                    },
                }}
                style={{
                    fontSize: '0.68rem',
                    fontWeight: '700',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#94a3b8',
                    position: 'relative',
                    zIndex: 1,
                    transition: 'color 0.3s ease',
                }}
            >
                {partner.name}
            </motion.span>
        </motion.a>
    );
};

/* ── main section ─────────────────────────────────────── */
const Partners = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-10%' });

    return (
        <section
            ref={ref}
            className="section-padding"
            style={{
                background: 'var(--bg-secondary)',
                borderTop: '1px solid rgba(17,151,185,0.06)',
                borderBottom: '1px solid rgba(17,151,185,0.06)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* subtle background glow */}
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%,-50%)',
                    width: '60%',
                    height: '60%',
                    background: 'radial-gradient(ellipse, rgba(17,151,185,0.04) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    filter: 'blur(40px)',
                }}
            />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>

                {/* header */}
                <div style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 56px)' }}>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5 }}
                        style={{
                            fontSize: '0.9rem',
                            fontWeight: '700',
                            letterSpacing: '0.2em',
                            textTransform: 'uppercase',
                            color: 'var(--accent-primary)',
                            marginBottom: '10px',
                        }}
                    >
                        Trusted By
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.55, delay: 0.07 }}
                        style={{
                            fontSize: 'clamp(0.85rem, 1.2vw, 0.95rem)',
                            color: '#94a3b8',
                            fontWeight: '400',
                            fontStyle: 'italic',
                        }}
                    >
                        Collaborating with global leaders in technology and infrastructure.
                    </motion.p>
                </div>

                {/* logo grid */}
                <div
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: 'clamp(8px, 3vw, 24px)',
                    }}
                >
                    {PARTNERS.map((partner, i) => (
                        <LogoCard
                            key={partner.name}
                            partner={partner}
                            delay={0.1 + i * 0.12}
                        />
                    ))}
                </div>
            </div>

            {/* Mobile 2-per-row override via inline media */}
            <style>{`
                @media (max-width: 480px) {
                    /* logo cards flex-wrap naturally — force 2 per row */
                    #partners-grid > a {
                        width: calc(50% - 12px);
                    }
                }
            `}</style>
        </section>
    );
};

export default Partners;
