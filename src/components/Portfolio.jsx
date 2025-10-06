import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ExternalLink, 
  Github, 
  Filter,
  Smartphone,
  Globe,
  Database,
  Eye
} from 'lucide-react';
import './Portfolio.css';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Poddle Business Dashboard",
      category: "web",
      type: "Full-Stack Web Application",
      description: "Comprehensive business dashboard for managing operations, analytics, and team collaboration with real-time data visualization.",
      image: "/api/placeholder/600/400",
      technologies: ["Angular", ".NET 8", "Azure", "SQL Server", "Docker", "Azure DevOps"],
      features: [
        "Real-time analytics dashboard",
        "Team collaboration tools",
        "Advanced reporting system",
        "Azure cloud deployment"
      ],
      liveUrl: "#",
      githubUrl: "#",
      role: "Full-Stack Developer",
      duration: "3 months"
    },
    {
      id: 2,
      title: "Mobile Attendance App",
      category: "mobile",
      type: "Flutter Mobile Application",
      description: "Geofencing-based attendance tracking application with real-time location verification and comprehensive reporting.",
      image: "/api/placeholder/600/400",
      technologies: ["Flutter", "Dart", "Firebase", "Google Maps", "Geofencing"],
      features: [
        "GPS-based attendance tracking",
        "Geofencing technology",
        "Real-time notifications",
        "Offline capability"
      ],
      liveUrl: "#",
      githubUrl: "#",
      role: "Mobile Developer",
      duration: "2 months"
    },
    {
      id: 3,
      title: "Gemstone Analysis Tool",
      category: "research",
      type: "Scientific Research Tool",
      description: "Advanced gemstone identification and analysis tool using Raman Spectroscopy with AI-powered classification system.",
      image: "/api/placeholder/600/400",
      technologies: ["Python", "Machine Learning", "Raman Spectroscopy", "Data Analysis", "Scientific Computing"],
      features: [
        "Spectroscopic analysis",
        "AI-powered classification",
        "Digital validation tools",
        "Research documentation"
      ],
      liveUrl: "#",
      githubUrl: "#",
      role: "Research Developer",
      duration: "6 months"
    },
    {
      id: 4,
      title: "E-Commerce Platform",
      category: "web",
      type: "Full-Stack E-Commerce",
      description: "Modern e-commerce platform with payment integration, inventory management, and admin dashboard.",
      image: "/api/placeholder/600/400",
      technologies: ["Angular", ".NET Core", "MongoDB", "Stripe", "Azure"],
      features: [
        "Payment gateway integration",
        "Inventory management",
        "Order tracking system",
        "Admin dashboard"
      ],
      liveUrl: "#",
      githubUrl: "#",
      role: "Full-Stack Developer",
      duration: "4 months"
    },
    {
      id: 5,
      title: "Task Management API",
      category: "api",
      type: "RESTful API Service",
      description: "Scalable task management API with authentication, real-time updates, and comprehensive documentation.",
      image: "/api/placeholder/600/400",
      technologies: [".NET 8", "Entity Framework", "JWT", "Swagger", "SQL Server"],
      features: [
        "RESTful API design",
        "JWT authentication",
        "Real-time updates",
        "API documentation"
      ],
      liveUrl: "#",
      githubUrl: "#",
      role: "Backend Developer",
      duration: "1 month"
    },
    {
      id: 6,
      title: "Weather Analytics App",
      category: "mobile",
      type: "Flutter Weather App",
      description: "Comprehensive weather application with forecasting, historical data, and location-based alerts.",
      image: "/api/placeholder/600/400",
      technologies: ["Flutter", "Firebase", "Weather API", "Charts", "Notifications"],
      features: [
        "Weather forecasting",
        "Historical data analysis",
        "Location-based alerts",
        "Interactive charts"
      ],
      liveUrl: "#",
      githubUrl: "#",
      role: "Mobile Developer",
      duration: "2 months"
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects', icon: <Eye size={16} /> },
    { key: 'web', label: 'Web Apps', icon: <Globe size={16} /> },
    { key: 'mobile', label: 'Mobile Apps', icon: <Smartphone size={16} /> },
    { key: 'api', label: 'APIs', icon: <Database size={16} /> },
    { key: 'research', label: 'Research', icon: <Filter size={16} /> }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="portfolio section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>Portfolio</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Showcasing my latest projects and technical solutions
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="portfolio-filters"
        >
          {filters.map((filter) => (
            <button
              key={filter.key}
              className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.icon}
              {filter.label}
            </button>
          ))}
        </motion.div>

        <div className="portfolio-grid">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="project-card card"
            >
              <div className="project-image">
                <div className="image-placeholder">
                  <div className="placeholder-content">
                    <h4>{project.title}</h4>
                    <p>{project.type}</p>
                  </div>
                </div>
                <div className="project-overlay">
                  <div className="project-links">
                    <a 
                      href={project.liveUrl} 
                      className="project-link"
                      aria-label="View live project"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a 
                      href={project.githubUrl} 
                      className="project-link"
                      aria-label="View source code"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-type">{project.type}</span>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-meta">
                  <div className="project-role">
                    <span className="meta-label">Role:</span>
                    <span className="meta-value">{project.role}</span>
                  </div>
                  <div className="project-duration">
                    <span className="meta-label">Duration:</span>
                    <span className="meta-value">{project.duration}</span>
                  </div>
                </div>

                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="no-projects"
          >
            <p>No projects found for the selected filter.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;