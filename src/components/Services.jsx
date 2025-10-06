import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  Smartphone, 
  Palette, 
  Cloud, 
  Database, 
  Code,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <Globe size={32} />,
      title: "Full-Stack Web Development",
      description: "Complete web application development using modern frameworks and technologies",
      features: [
        "Angular & React frontend development",
        ".NET 8 backend APIs",
        "Database design & optimization",
        "Responsive & modern UI/UX"
      ],
      technologies: ["Angular", ".NET 8", "TypeScript", "SQL Server"]
    },
    {
      icon: <Smartphone size={32} />,
      title: "Mobile App Development",
      description: "Cross-platform mobile applications with native performance and user experience",
      features: [
        "Flutter cross-platform development",
        "Firebase integration",
        "Real-time features",
        "App store deployment"
      ],
      technologies: ["Flutter", "Dart", "Firebase", "Native APIs"]
    },
    {
      icon: <Palette size={32} />,
      title: "UI/UX Design Support",
      description: "User-centered design and interface development for optimal user experience",
      features: [
        "Modern UI component design",
        "User experience optimization",
        "Responsive design implementation",
        "Design system development"
      ],
      technologies: ["CSS3", "Figma", "Angular Material", "Responsive Design"]
    },
    {
      icon: <Cloud size={32} />,
      title: "Cloud & DevOps Solutions",
      description: "Scalable cloud infrastructure and automated deployment pipelines",
      features: [
        "Azure cloud deployment",
        "CI/CD pipeline setup",
        "Docker containerization",
        "Infrastructure as Code"
      ],
      technologies: ["Azure", "Docker", "Kubernetes", "Azure DevOps"]
    },
    {
      icon: <Database size={32} />,
      title: "Firebase Integration",
      description: "Complete Firebase backend solutions for rapid development and scalability",
      features: [
        "Real-time database setup",
        "Authentication implementation",
        "Cloud functions development",
        "Analytics integration"
      ],
      technologies: ["Firebase", "Cloud Functions", "Firestore", "Authentication"]
    },
    {
      icon: <Code size={32} />,
      title: "API Development",
      description: "Robust and scalable REST APIs with comprehensive documentation",
      features: [
        "RESTful API design",
        "API documentation",
        "Authentication & authorization",
        "Performance optimization"
      ],
      technologies: [".NET Core", "Swagger", "JWT", "Entity Framework"]
    }
  ];

  return (
    <section id="services" className="services section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>Services & Solutions</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Comprehensive technology solutions tailored to your business needs
          </p>
        </motion.div>

        <div className="services-grid grid grid-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="service-card card"
            >
              <div className="service-header">
                <div className="service-icon">
                  {service.icon}
                </div>
                <h3 className="service-title">{service.title}</h3>
              </div>

              <p className="service-description">{service.description}</p>

              <div className="service-features">
                <h4>What's Included:</h4>
                <ul className="features-list">
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.8 + featureIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="feature-item"
                    >
                      <CheckCircle size={16} className="feature-icon" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="service-technologies">
                <div className="tech-stack">
                  {service.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="service-cta btn btn-outline"
                onClick={() => {
                  const contactSection = document.querySelector('#contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Learn More
                <ArrowRight size={16} />
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="services-cta"
        >
          <div className="cta-content">
            <h3>Ready to Start Your Project?</h3>
            <p>Let's discuss how I can help bring your ideas to life with modern technology solutions.</p>
            <button
              className="btn btn-primary"
              onClick={() => {
                const contactSection = document.querySelector('#contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Get In Touch
              <ArrowRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;