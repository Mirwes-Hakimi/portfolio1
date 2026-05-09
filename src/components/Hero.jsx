import '../styles/Hero.css';
// import { useState, useEffect } from 'react';
function Hero(){

 

    return (
        <section className='hero'>
          <div className='hero__content'>
            <p className='hero__greeting'>Hi, I'm</p>
            <h1 className='hero__name'>Mirwes Hakimi</h1>
            <h2 className='hero__title'>Front-End Developer & AI Integrator</h2>
            <p className='hero__bio'>
            I build clean, fast, and modern web experiences. 
          Available for full-time roles and freelance projects.</p>  
          <div className='hero__buttons'>
            <a href='#projects' className='btn btn--primary'>View My Work</a>
            <a href='#contact' className='btn btn--outline'>Let's Talk</a>
          </div>
          </div>
        </section>
    )
}

export default Hero;