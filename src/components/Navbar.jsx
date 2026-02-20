import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* lock body scroll while mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Purpose', href: '#purpose' },
    { name: 'Products', href: '#products' },
    { name: 'Why Partner', href: '#advantage' },
    { name: 'Contact', href: '#contact' },
  ];

  const close = () => setIsOpen(false);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 w-full z-50 transition-all duration-500"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        style={{
          backgroundColor: scrolled ? 'var(--nav-blend)' : 'transparent',
          boxShadow: scrolled ? '0 10px 30px rgba(0,0,0,0.08)' : 'none',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          height: scrolled ? '64px' : '80px',
          borderBottom: scrolled ? '1px solid rgba(17,151,185,0.1)' : 'none',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>

          {/* Logo */}
          <a href="#" onClick={close} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', zIndex: 1001 }}>
            <img
              src="/logo.png"
              alt="InfAIra Logo"
              onError={(e) => { e.target.style.display = 'none'; }}
              style={{
                height: scrolled ? '32px' : '40px',
                width: 'auto',
                maxWidth: '140px',
                objectFit: 'contain',
                transition: 'height 0.3s ease',
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.05))',
              }}
            />
            <span
              className="text-gradient"
              style={{ fontSize: '1.6rem', fontWeight: 'bold', letterSpacing: '-0.02em' }}
            >
              InfAIra
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden-mobile" style={{ display: 'flex', alignItems: 'center', gap: '36px' }}>
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-link"
                style={{ color: 'var(--text-primary)', fontWeight: '500', position: 'relative', fontSize: '0.92rem', opacity: 0.9 }}
              >
                <span className="link-text">{link.name}</span>
                <span className="underline-effect" />
              </a>
            ))}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`mailto:${data?.era?.email || 'sales@infaira.ai'}`}
              style={{
                padding: '10px 22px',
                background: 'var(--accent-primary)',
                color: 'white',
                borderRadius: '50px',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '0.88rem',
                boxShadow: '0 4px 15px rgba(17,151,185,0.3)',
                whiteSpace: 'nowrap',
              }}
            >
              Get Started
            </motion.a>
          </div>

          {/* Mobile Hamburger */}
          <div className="mobile-toggle" style={{ display: 'none', zIndex: 1001 }}>
            <button
              onClick={() => setIsOpen(o => !o)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-primary)',
                padding: '8px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: '44px',
                minHeight: '44px',
              }}
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Full-screen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(5,30,46,0.4)',
                backdropFilter: 'blur(4px)',
                WebkitBackdropFilter: 'blur(4px)',
                zIndex: 998,
              }}
            />

            {/* Slide-in panel */}
            <motion.div
              key="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 36 }}
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                width: 'min(320px, 90vw)',
                background: '#ffffff',
                zIndex: 999,
                display: 'flex',
                flexDirection: 'column',
                padding: '100px 32px 48px',
                boxShadow: '-20px 0 60px rgba(5,30,46,0.15)',
                overflowY: 'auto',
              }}
            >
              {/* Nav links */}
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                {links.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={close}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: 0.08 + i * 0.06 } }}
                    exit={{ opacity: 0 }}
                    style={{
                      color: 'var(--text-primary)',
                      fontWeight: '600',
                      fontSize: '1.25rem',
                      padding: '14px 0',
                      borderBottom: '1px solid rgba(17,151,185,0.08)',
                      display: 'block',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {link.name}
                  </motion.a>
                ))}
              </nav>

              {/* Get Started CTA inside mobile menu */}
              <motion.a
                href={`mailto:${data?.era?.email || 'sales@infaira.ai'}`}
                onClick={close}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.42 } }}
                style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '16px 24px',
                  background: 'var(--accent-primary)',
                  color: '#fff',
                  borderRadius: '50px',
                  fontWeight: '700',
                  fontSize: '1rem',
                  marginTop: '32px',
                  boxShadow: '0 8px 24px rgba(17,151,185,0.28)',
                  minHeight: '52px',
                  lineHeight: '1.2',
                }}
              >
                Get Started
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        .nav-link {
          position: relative;
          color: var(--text-primary);
          text-decoration: none;
        }
        .underline-effect {
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0%;
          height: 2px;
          background-color: var(--accent-primary);
          transition: width 0.3s ease;
        }
        .nav-link:hover .underline-effect {
          width: 100%;
        }
        @media (max-width: 1024px) {
          .hidden-mobile { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
