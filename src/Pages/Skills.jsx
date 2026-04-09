   import React from "react";
import './skill.css'
function Skills() {
  return (
    <section id="skills" className="skills-new">
      <div className="container">
        <h3 className="section-title">My Skills</h3>
        <div className="skills-icons-grid">
          <div className="skill-card">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/html5.svg" alt="HTML5" className="skill-img" />
            <div className="skill-info">
              <span>HTML5</span>
              <strong>95%</strong>
            </div>
          </div>
          <div className="skill-card">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/css3.svg" alt="CSS3" className="skill-img" />
            <div className="skill-info">
              <span>CSS3</span>
              <strong>90%</strong>
            </div>
          </div>
          <div className="skill-card">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/javascript.svg" alt="JavaScript" className="skill-img" />
            <div className="skill-info">
              <span>JavaScript</span>
              <strong>85%</strong>
            </div>
          </div>
          <div className="skill-card">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/react.svg" alt="React" className="skill-img" />
            <div className="skill-info">
              <span>React</span>
              <strong>80%</strong>
            </div>
          </div>
          // <div className="skill-card">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/tailwindcss.svg" alt="Tailwind" className="skill-img" />
            <div className="skill-info">
              <span>Tailwind</span>
              <strong>85%</strong>
            </div> 
          </div>
          <div className="skill-card">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/git.svg" alt="Git" className="skill-img" />
            <div className="skill-info">
              <span>Git</span>
              <strong>90%</strong>
            </div>
          </div>
          <div className="skill-card">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/figma.svg" alt="Figma" className="skill-img" />
            <div className="skill-info">
              <span>Figma</span>
              <strong>75%</strong>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
}

export default Skills;
 


