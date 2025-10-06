import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Download, Mail } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const handleScrollToPortfolio = () => {
    const element = document.querySelector('#portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero section">
      <div className="hero-background">
        <div className="circuit-pattern"></div>
        <div className="floating-particles"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-text"
          >
            <h1 className="hero-title">
              <span className="hero-greeting">Hi, I'm{' '}</span>
              <span className="hero-name glow">Kowarththanan</span>
              <br />
              <span className="hero-subtitle">Full-Stack Software Engineer</span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="hero-description"
            >
              I build scalable digital solutions using{' '}
              <span className="tech-highlight">Angular</span>,{' '}
              <span className="tech-highlight">Flutter</span>,{' '}
              <span className="tech-highlight">.NET 8</span>, and{' '}
              <span className="tech-highlight">Azure</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="hero-cta"
            >
              <button
                className="btn btn-primary"
                onClick={handleScrollToPortfolio}
              >
                View My Work
              </button>
              <button
                className="btn btn-outline"
                onClick={handleScrollToContact}
              >
                <Mail size={20} />
                Contact Me
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hero-visual"
          >
            <div className="code-illustration">
              <div className="code-line">
                <span className="code-keyword">const</span>{' '}
                <span className="code-variable">developer</span>{' '}
                <span className="code-operator">=</span>{' '}
                <span className="code-string">"Kowarththanan"</span>;
              </div>
              <div className="code-line">
                <span className="code-keyword">const</span>{' '}
                <span className="code-variable">skills</span>{' '}
                <span className="code-operator">=</span>{' '}
                <span className="code-bracket">[</span>
              </div>
              <div className="code-line code-indent">
                <span className="code-string">"Angular"</span>,
              </div>
              <div className="code-line code-indent">
                <span className="code-string">"Flutter"</span>,
              </div>
              <div className="code-line code-indent">
                <span className="code-string">".NET 8"</span>,
              </div>
              <div className="code-line code-indent">
                <span className="code-string">"Azure"</span>
              </div>
              <div className="code-line">
                <span className="code-bracket">];</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="hero-scroll"
        >
          <ChevronDown className="scroll-icon" />
          <span>Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;