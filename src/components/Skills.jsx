import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Database, 
  Cloud, 
  Smartphone, 
  Palette, 
  Users,
  ChevronRight 
} from 'lucide-react';
import './Skills.css';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  const skillCategories = [
    {
      title: "Languages & Frameworks",
      icon: <Code size={24} />,
      skills: [
        { name: "C#", level: 90, description: "Backend APIs, Services, Clean Architecture" },
        { name: "Angular", level: 85, description: "Frontend development, TypeScript, RxJS" },
        { name: "Flutter", level: 80, description: "Cross-platform mobile development" },
        { name: ".NET 8", level: 88, description: "Web APIs, Entity Framework, Microservices" },
        { name: "TypeScript", level: 82, description: "Type-safe JavaScript development" },
        { name: "Python", level: 75, description: "AI/ML, Data Analysis, Automation" }
      ]
    },
    {
      title: "Databases & Storage",
      icon: <Database size={24} />,
      skills: [
        { name: "SQL Server", level: 85, description: "Database design, optimization, T-SQL" },
        { name: "MongoDB", level: 78, description: "NoSQL, document databases, aggregation" },
        { name: "Firebase", level: 80, description: "Real-time database, authentication" },
        { name: "Entity Framework", level: 82, description: "ORM, Code First, migrations" }
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud size={24} />,
      skills: [
        { name: "Azure", level: 85, description: "Cloud services, App Services, Functions" },
        { name: "Docker", level: 80, description: "Containerization, orchestration" },
        { name: "CI/CD", level: 78, description: "Azure DevOps, automated deployments" },
        { name: "Kubernetes", level: 70, description: "Container orchestration, scaling" },
        { name: "GitHub/GitLab", level: 88, description: "Version control, collaboration" }
      ]
    },
    {
      title: "Mobile & Web",
      icon: <Smartphone size={24} />,
      skills: [
        { name: "Flutter", level: 80, description: "Cross-platform mobile apps" },
        { name: "Angular", level: 85, description: "Single-page applications" },
        { name: "HTML/CSS", level: 88, description: "Responsive design, modern CSS" },
        { name: "PWA", level: 75, description: "Progressive web applications" }
      ]
    },
    {
      title: "Tools & Technologies",
      icon: <Palette size={24} />,
      skills: [
        { name: "RabbitMQ", level: 72, description: "Message queuing, async processing" },
        { name: "AI & ML", level: 70, description: "Python AI, machine learning" },
        { name: "REST APIs", level: 90, description: "API design, documentation, testing" },
        { name: "Microservices", level: 75, description: "Distributed architecture" }
      ]
    },
    {
      title: "Soft Skills",
      icon: <Users size={24} />,
      skills: [
        { name: "Problem Solving", level: 92, description: "Analytical thinking, debugging" },
        { name: "Team Collaboration", level: 88, description: "Agile, cross-functional teams" },
        { name: "Research Mindset", level: 90, description: "Scientific approach, innovation" },
        { name: "Communication", level: 85, description: "Technical documentation, presentations" }
      ]
    }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>Skills & Expertise</h2>
          <div className="section-divider"></div>
        </motion.div>

        <div className="skills-content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="skills-categories"
          >
            {skillCategories.map((category, index) => (
              <button
                key={index}
                className={`category-btn ${activeCategory === index ? 'active' : ''}`}
                onClick={() => setActiveCategory(index)}
              >
                <div className="category-icon">
                  {category.icon}
                </div>
                <span className="category-title">{category.title}</span>
                <ChevronRight className="category-arrow" />
              </button>
            ))}
          </motion.div>

          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="skills-display"
          >
            <div className="skills-header">
              <div className="skills-category-icon">
                {skillCategories[activeCategory].icon}
              </div>
              <h3>{skillCategories[activeCategory].title}</h3>
            </div>

            <div className="skills-grid">
              {skillCategories[activeCategory].skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="skill-card card"
                >
                  <div className="skill-header">
                    <h4 className="skill-name">{skill.name}</h4>
                    <span className="skill-level">{skill.level}%</span>
                  </div>
                  
                  <div className="skill-progress">
                    <motion.div
                      className="skill-progress-bar"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
                    />
                  </div>
                  
                  <p className="skill-description">{skill.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;