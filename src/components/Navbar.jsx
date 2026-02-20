import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20); // More sensitive trigger
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Purpose', href: '#purpose' },
    { name: 'Products', href: '#products' },
    { name: 'Why Partner', href: '#advantage' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-500"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      style={{
        backgroundColor: scrolled ? 'var(--nav-blend)' : 'transparent',
        boxShadow: scrolled ? '0 10px 30px rgba(0,0,0,0.08)' : 'none',
        backdropFilter: 'blur(10px)',
        height: scrolled ? '70px' : '90px', // Shrink on scroll
        borderBottom: scrolled ? '1px solid rgba(17, 151, 185, 0.1)' : 'none',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img
              src="/logo.png"
              alt="InfAIra Logo"
              onError={(e) => { e.target.style.display = 'none'; }}
              style={{
                height: scrolled ? '35px' : '45px',
                width: 'auto',
                maxWidth: '150px',
                objectFit: 'contain',
                transition: 'height 0.3s ease',
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.05))'
              }}
            />
            <span
              className="text-gradient"
              style={{
                fontSize: '1.75rem',
                fontWeight: 'bold',
                letterSpacing: '-0.02em'
              }}
            >
              InfAIra
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden-mobile" style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="nav-link"
              style={{
                color: 'var(--text-primary)',
                fontWeight: '500',
                position: 'relative',
                fontSize: '0.95rem',
                opacity: 0.9
              }}
            >
              <span className="link-text">{link.name}</span>
              <span className="underline-effect"></span>
            </a>
          ))}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={`mailto:${data?.era?.email || 'sales@infaira.ai'}`}
            style={{
              padding: '10px 24px',
              background: 'var(--accent-primary)',
              color: 'white',
              borderRadius: '50px',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '0.9rem',
              boxShadow: '0 4px 15px rgba(17, 151, 185, 0.3)'
            }}
          >
            Get Started
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="mobile-toggle" style={{ display: 'none' }}>
          <button onClick={() => setIsOpen(!isOpen)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-primary)' }}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-menu"
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              width: '100%',
              backgroundColor: 'rgba(255, 255, 255, 0.98)',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              borderBottom: '1px solid rgba(0,0,0,0.05)',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
              overflow: 'hidden'
            }}
          >
            {links.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} style={{ color: 'var(--text-primary)', fontWeight: '500', padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>
                {link.name}
              </a>
            ))}
          </motion.div>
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
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </motion.nav>
  );
};

export default Navbar;
