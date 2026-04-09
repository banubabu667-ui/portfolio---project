/* import React from "react";
import './project.css'
function Project(){
    return(
        <> */
        {/*  <section class="projects">
 <h2>My Projects</h2> 
  <div class="projects-grid">
    <div class="project-card">
      <img src="dynamic-portfolio-screenshot.jpg" alt="Dynamic Portfolio"> 
       <h3>New Dynamic Portfolio</h3>
      <p>Modern portfolio with smooth animations and responsive design.</p>
      <span class="tech">HTML • CSS • JavaScript</span>
      <div class="links">
        <a href="#" target="_blank">Live Demo</a>
        <a href="#" target="_blank">GitHub</a>
      </div>
    </div>   */}
     
   {/*  <div class="project-card">
   <img src="" alt="" />
      <h3>Coffee Shop Website</h3>
      <p>Responsive coffee shop site with menu and gallery sections.</p>
      <span class="tech">HTML • CSS • JavaScript</span>
      <div class="links">
        <a href="#" target="_blank">Live Demo</a>
        <a href="#" target="_blank">GitHub</a>
      </div>
    </div>
    
    <div class="project-card">
   <img src="" alt="" />
      <h3>React Calculator</h3>
      <p>Functional calculator built with React and modern UI.</p>
      <span class="tech">React • CSS</span>
      <div class="links">
        <a href="#" target="_blank">Live Demo</a>
        <a href="#" target="_blank">GitHub</a>
      </div>
    </div>
    
    <div class="project-card">
    <img src="" alt="" />
      <h3>Handcraft Store</h3>
      <p>E-commerce style site for handmade products.</p>
      <span class="tech">HTML • CSS • JavaScript</span>
      <div class="links">
        <a href="#" target="_blank">Live Demo</a>
        <a href="#" target="_blank">GitHub</a>
      </div>
    </div>
  


        </>
    )
}

export default Project;
 */}


 import React, { useState } from "react";
import './project.css';

const projects = [
  {
    id: 1,
    title: "Coffee Shop Website",
    description: "Responsive coffee shop site with menu and gallery sections. Features smooth scrolling parallax effects and interactive menu animations.",
    tech: "HTML • CSS • JavaScript",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&fit=crop",
    demo: "#",
    github: "#"
  },
  {
    id: 2,
    title: "React Calculator",
    description: "Functional calculator built with React hooks and modern UI. Includes keyboard support and beautiful micro-interactions.",
    tech: "React • CSS • Framer Motion",
    image: "https://img.freepik.com/free-photo/business-concept-with-hands-using-calculator_23-2147985101.jpg?semt=ais_hybrid&w=740&q=80",
    demo: "#",
    github: "#"
  },
  {
    id: 3,
    title: "Handcraft Store",
    description: "E-commerce style site for handmade products with cart functionality, product filtering, and smooth checkout animations.",
    tech: "HTML • CSS • JavaScript • LocalStorage",
    image: "https://img.freepik.com/free-photo/woman-craftmaster-pottery-shop_1303-23729.jpg",
    demo: "#",
    github: "#"
  },
  {
     id: 4,
    title: "Dynamic Portfolio",
    description: "Modern portfolio with smooth animations, responsive design, and interactive project showcase with live previews.",
    tech: "React • Tailwind • GSAP",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHtCAHXUAAHngvTPNDPtqvFVCcHbEaZu8Mjg&s",
    demo: "#",
    github: "#" 
  }
];

function Project() {
  const [selectedProject, setSelectedProject] = useState(null);

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <section className="projects-section">
        <div className="section-header">
          <h2 className="section-title">My Projects</h2>
          <div className="title-underline"></div>
        </div>
        
        <div className="projects-grid">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="project-card"
              onClick={() => openModal(project)}
            >
              <div className="card-image-container">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="project-image"
                />
                <div className="image-overlay">
                  <div className="overlay-content">
                    <span className="view-details">View Details</span>
                  </div>
                </div>
              </div>
              
              <div className="card-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <span className="tech-stack">{project.tech}</span>
                <div className="project-links">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link-demo">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                    Live Demo
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-github">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.41 2.87 8.17 6.84 9.48.48.09.64-.21.64-.46v-1.69c-2.78.61-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.28 1.08 2.83.83.09-.65.35-1.08.63-1.32-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0112 6.8c.85.004 1.71.11 2.52.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .25.15.55.64.46C19.13 20.17 22 16.41 22 12c0-5.52-4.48-10-10-10z"/>
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
            


                
            </div>
              </div>
            
        
        
      )}
    </>
  );
}

export default Project;
