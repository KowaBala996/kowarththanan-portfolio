import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import './Education.css';

const Education = () => {
  const educationData = [
    {
      degree: "Software Engineering Diploma",
      institution: "Unicom TIC, Jaffna",
      period: "Mar 2024 – Dec 2024",
      location: "Jaffna, Sri Lanka",
      description: "Comprehensive program covering modern software development practices, including full-stack development, cloud technologies, and industry best practices.",
      highlights: [
        "Full-Stack Development",
        "Cloud Computing (Azure)",
        "DevOps & CI/CD",
        "Mobile App Development"
      ]
    },
    {
      degree: "BASc in Mineral Resources & Technology",
      institution: "Uva Wellassa University",
      period: "2019 – 2023",
      location: "Badulla, Sri Lanka",
      description: "Specialized in mineral processing, resource evaluation, and technological applications in the mineral industry with focus on research and innovation.",
      highlights: [
        "Mineral Processing",
        "Resource Evaluation",
        "Research Methodology",
        "Data Analysis"
      ]
    }
  ];

  return (
    <section id="education" className="education section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>Education</h2>
          <div className="section-divider"></div>
        </motion.div>

        <div className="education-timeline">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`education-card card ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="education-header">
                <div className="education-icon">
                  <GraduationCap size={24} />
                </div>
                <div className="education-meta">
                  <h3 className="education-degree">{edu.degree}</h3>
                  <p className="education-institution">{edu.institution}</p>
                  <div className="education-details">
                    <span className="education-period">
                      <Calendar size={16} />
                      {edu.period}
                    </span>
                    <span className="education-location">
                      <MapPin size={16} />
                      {edu.location}
                    </span>
                  </div>
                </div>
              </div>
              
              <p className="education-description">{edu.description}</p>
              
              <div className="education-highlights">
                <h4>Key Areas:</h4>
                <div className="highlights-grid">
                  {edu.highlights.map((highlight, highlightIndex) => (
                    <span key={highlightIndex} className="highlight-tag">
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;