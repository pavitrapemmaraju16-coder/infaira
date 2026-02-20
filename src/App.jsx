import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Purpose from './components/Purpose.jsx';
import Products from './components/Products.jsx';
import Advantage from './components/Advantage.jsx';
import Cta from './components/Cta.jsx';
import Partners from './components/Partners.jsx';
import Footer from './components/Footer.jsx';
import data from './content/data.json';
import './index.css';

function App() {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
    document.body.classList.add('light-mode');
  }, []);

  if (!data || !data.hero) {
    return <div style={{ padding: '50px', textAlign: 'center' }}>Error: Configuration data (data.json) missing or invalid.</div>;
  }

  return (
    <div className="App">
      {/* Soft gradient glow near top-left / logo area */}
      <div
        style={{
          position: 'fixed',
          top: '-20%',
          left: '-10%',
          width: '80%',
          height: '80%',
          background: 'radial-gradient(circle at center, rgba(17, 151, 185, 0.08) 0%, transparent 60%)',
          zIndex: -1,
          pointerEvents: 'none',
          filter: 'blur(60px)',
          opacity: 0.8
        }}
      />

      <Navbar data={data} />
      <Hero data={data.hero} />
      <About data={data.about} />
      <Purpose data={data.purpose} />
      <Products data={data.products} />
      <Advantage data={data.advantage} />
      <Cta data={data.era} />
      <Partners />
      <Footer data={data.footer} />
    </div>
  );
}

export default App;
