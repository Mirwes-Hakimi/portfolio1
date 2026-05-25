import { useContext } from "react";
import "../styles/Projects.css";


const projects = [
    {
        id: 1,
        title: "Healthy Home CA",
        description: 'A clean business website built from scratch with HTML, CSS, and JavaScript. Focused on performance and user experience.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        liveUrl: 'https://www.healthyhomeca.com/',
        githubUrl:"https://github.com/Mirwes-Hakimi/healthyhomica"
    },
    {
        id: 2,
        title: 'Portfolio Website',
        description: 'Personal developer portfolio built in React with a clean modern design. The site you are looking at right now.',
        tags: ['React', 'CSS', 'Vite'],
        liveUrl: '#',
        githubUrl:"https://github.com/Mirwes-Hakimi/portfolio1"
    },
    {
        
  id: 3,
  title: 'AI Interview Coach',
  description: 'Coming soon — an AI-powered tool that analyzes resumes against job descriptions and suggests improvements.',
  tags: ['React', 'Next.js', 'Claude API'], /* fix: replace A and B with real tags */
  liveUrl: '#',
  githubUrl: '#'


    }
]


function Projects() {



    return (
        <section className="projects" id="projects">
          <div className="projects__container">
           <h2 className="projects__heading">Projects</h2>
           <div className="projects__grid">
             {projects.map(project => (
                <div className="project__card" key={project.id}>
                  <div className="project__card-header">
                    <h3 className="project__title">{project.title}</h3>
                  </div>   
                  <p className="project__description">{project.description}</p>
                  <div className="project__tags">
                  {project.tags.map(tag => (
                    <span className="project__tag" key={tag}>{tag} </span>
                  ))} 
                  </div>
                  <div className="project__links">
                   <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn--primary">Live Demo</a>
                   <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn--outline">GitHub</a>
                 </div>
                 </div>
                ))}
           </div>
          </div>
        </section>
    )
}

export default Projects;