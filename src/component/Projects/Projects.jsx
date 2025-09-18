import React from 'react';
import './Projects.css';
import { Github, ExternalLink } from 'lucide-react';


const Projects = () => {
    const projectsData = [
        {
            id: 1,
            title: "AI Based Interview Preparation System",
            image: "./interview.png",
            alt: "Interview-Preparation with AI",
            technologies: ["Django", "HTML", "Javascript", "CSS"],
            links: {
                github: "https://github.com/keshav-4-coder/Interview-Prepare-with-AI",
            }
        },
        {
            id: 2,
            title: "Online Musical instruments shop Website",
            image: "./Musical .png",
            alt: "Musical Instruments Website",
            technologies: ["JavaScript", "HTML", "CSS"],
            links: {
                github: "https://github.com/keshav-4-coder/Online-Musical-Instrument-Store",
            }
        },
        {
            id: 3,
            title: "Smart electronic vehicle charging System",
            image: "./smartcharge.png",
            alt: "Smart vechiche charging system",
            technologies: ["Tinkercad", "C#", "Arduino", "Sensors"],
            links: {
                github: "https://github.com/keshav-4-coder/Smart-vehicle-charging-system",
            }
        },
        {
            id: 4,
            title: "Hospital Management System",
            image: "./HMS.png",
            alt: "Hospital Management System",
            technologies: ["Python"],
            links: {
                github: "https://github.com/keshav-4-coder/Hospital-Management-System",
            }
        },
        {
            id: 5,
            title: "Carrier Guidence (Ongoing) ",
            image: "./carrier.png",
            alt: "AI based career guidnce system",
            technologies: ["NLP","react", "HTML/CSS", "Database"],
            links: {
                github: "https://github.com/keshav-4-coder/navigator-ai"
            }
        }
    ];

    return (
        <section className="projects-section" id="projects">
            <div className="projects-container">
                <div className="projects-header">
                    <h2 className="projects-title">My Projects</h2>
                    <div className="title-underline"></div>
                </div>

                <div className="projects-grid">
                    {projectsData.map((project) => (
                        <div key={project.id} className="project-card">
                            <div className="project-image">
                                <img
                                    src={project.image}
                                    alt={project.alt}
                                    className="project-img"
                                />
                            </div>

                            <div className="project-content">
                                <h3>{project.title}</h3>

                                <div className='project-req'>

                                    <div className="project-tech">
                                        {project.technologies.map((tech, index) => (
                                            <span key={index}>{tech}</span>
                                        ))}
                                    </div>

                                    <div className="project-links">
                                        {project.links.demo && (
                                            <a href={project.links.demo} className="project-link">
                                                <span>Live Demo</span>
                                                <ExternalLink size={16} className="project-link-icon" />
                                            </a>
                                        )}
                                        <a href={project.links.github} className="project-link" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                                            <span className="social-icon">
                                                <Github size={20} />
                                                GitHub
                                            </span>
                                            <ExternalLink size={16} className="project-link-icon" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;