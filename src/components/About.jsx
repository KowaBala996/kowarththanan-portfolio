import React from 'react';
import { motion } from 'framer-motion';
import { Code, Microscope, Target } from 'lucide-react';
import './About.css';

const About = () => {
  const highlights = [
    {
      icon: <Code size={24} />,
      title: "Associate Software Engineer",
      subtitle: "Unicorn Connected Apps",
      description: "Building scalable solutions with modern tech stack"
    },
    {
      icon: <Microscope size={24} />,
      title: "Scientific Research Background",
      subtitle: "Mineral Processing & Technology",
      description: "Bridging technology with real-world scientific applications"
    },
    {
      icon: <Target size={24} />,
      title: "Passion for Innovation",
      subtitle: "Technology + Impact",
      description: "Merging technical expertise with meaningful solutions"
    }
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>About Me</h2>
          <div className="section-divider"></div>
        </motion.div>

        <div className="about-content grid grid-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="about-text"
          >
            <p className="about-intro">
              As a dedicated Full-Stack Software Engineer, I bring a unique blend of 
              technical expertise and scientific research experience to every project. 
              My journey from mineral processing research to cutting-edge software 
              development has shaped my analytical mindset and problem-solving approach.
            </p>
            
            <p>
              Currently working as an Associate Software Engineer at Unicorn Connected Apps, 
              I specialize in creating robust, scalable applications using modern technologies 
              like Angular, Flutter, .NET 8, and Azure cloud services. My background in 
              scientific research adds a methodical approach to software development, 
              ensuring solutions are not just functional but optimized and reliable.
            </p>

            <p>
              I'm passionate about leveraging technology to create meaningful impact, 
              whether it's developing business applications, mobile solutions, or 
              integrating AI-powered tools. My goal is to bridge the gap between 
              complex technical solutions and real-world business needs.
            </p>

            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">2+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">10+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">5+</span>
                <span className="stat-label">Technologies Mastered</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="about-highlights"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                className="highlight-card card"
              >
                <div className="highlight-icon">
                  {highlight.icon}
                </div>
                <div className="highlight-content">
                  <h3 className="highlight-title">{highlight.title}</h3>
                  <p className="highlight-subtitle">{highlight.subtitle}</p>
                  <p className="highlight-description">{highlight.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;