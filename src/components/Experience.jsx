import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ArrowRight } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: "Associate Software Engineer",
      company: "Unicorn Connected Apps",
      period: "Jan 2025 – Present",
      location: "Sri Lanka",
      type: "Full-Time",
      description: "Leading full-stack development projects using modern technologies and implementing DevOps practices for scalable application deployment.",
      responsibilities: [
        "Developing robust web applications using Angular and .NET 8",
        "Building cross-platform mobile applications with Flutter",
        "Implementing CI/CD pipelines and containerization with Docker",
        "Managing cloud infrastructure on Azure platform",
        "Collaborating with cross-functional teams in agile environment"
      ],
      technologies: ["Angular", ".NET 8", "Flutter", "Azure", "Docker", "SQL Server", "MongoDB"]
    },
    {
      title: "Software Engineering Intern",
      company: "Unicorn Connected Apps",
      period: "Mar 2024 – Dec 2024",
      location: "Sri Lanka",
      type: "Internship",
      description: "Gained hands-on experience in full-stack development while contributing to real-world projects and learning industry best practices.",
      responsibilities: [
        "Assisted in developing web applications using Angular framework",
        "Contributed to backend API development with .NET technologies",
        "Participated in code reviews and testing processes",
        "Learned DevOps practices and cloud deployment strategies",
        "Collaborated on mobile app development projects"
      ],
      technologies: ["Angular", ".NET", "C#", "TypeScript", "Git", "Azure DevOps"]
    },
    {
      title: "Research Assistant",
      company: "GEM & Jewellery Institute",
      period: "2022 – 2023",
      location: "Sri Lanka",
      type: "Research",
      description: "Conducted advanced research on gemstone testing methodologies and developed digital tools for scientific validation and analysis.",
      responsibilities: [
        "Researched gemstone identification using Raman Spectroscopy",
        "Developed digital analysis tools for mineral testing",
        "Conducted scientific validation of testing methods",
        "Documented research findings and methodology",
        "Collaborated with international research communities"
      ],
      technologies: ["Python", "Data Analysis", "Scientific Computing", "Research Methodology"]
    }
  ];

  return (
    <section id="experience" className="experience section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>Work Experience</h2>
          <div className="section-divider"></div>
        </motion.div>

        <div className="experience-list">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="experience-card card"
            >
              <div className="experience-header">
                <div className="experience-icon">
                  <Briefcase size={24} />
                </div>
                <div className="experience-meta">
                  <div className="experience-title-section">
                    <h3 className="experience-title">{exp.title}</h3>
                    <span className="experience-type">{exp.type}</span>
                  </div>
                  <p className="experience-company">{exp.company}</p>
                  <div className="experience-details">
                    <span className="experience-period">
                      <Calendar size={16} />
                      {exp.period}
                    </span>
                    <span className="experience-location">
                      <MapPin size={16} />
                      {exp.location}
                    </span>
                  </div>
                </div>
              </div>

              <p className="experience-description">{exp.description}</p>

              <div className="experience-responsibilities">
                <h4>Key Responsibilities:</h4>
                <ul>
                  {exp.responsibilities.map((responsibility, respIndex) => (
                    <motion.li
                      key={respIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.8 + respIndex * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <ArrowRight size={16} className="responsibility-icon" />
                      {responsibility}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="experience-technologies">
                <h4>Technologies Used:</h4>
                <div className="tech-tags">
                  {exp.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 1 + techIndex * 0.05 }}
                      viewport={{ once: true }}
                      className="tech-tag"
                    >
                      {tech}
                    </motion.span>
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

export default Experience;