import '../styles/About.css';

function About() {
     

    return (
        <section className='about' id='about'>
          <div className='about__container'>
            <h2 className='about__heading'>About Me</h2>
             <div className='about__content'>
               <div className='about__text'>
                 <p>
                  I'm a Front-End Developer based in the Bay Area with experience 
                   building modern web applications using React and JavaScript. 
                   I'm currently expanding into AI integration and Next.js.
                 </p>
             <p>
              I'm open to full-time roles and freelance projects. 
              I bring clean code, fast delivery, and clear communication.
            </p>
            </div>
              <div className='about__skills'>
                <h3>Tech Stack</h3>
                <div className='skills__grid'>
                   <span className='skill__tag'>React</span>
                   <span className='skill__tag'>JavaScript</span>
                   <span className='skill__tag'>Redux Toolkit</span>
                    <span className="skill__tag">CSS</span>
                    <span className="skill__tag">Next.js</span>
                    <span className="skill__tag">TypeScript</span>
                    <span className="skill__tag">Git</span>
                    <span className="skill__tag">AI APIs</span>
                </div>
              </div>

             </div>
              </div>
        </section>
    )
}
export default About;