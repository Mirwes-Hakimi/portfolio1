import '../styles/Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">
          <div className="navbar__logo">Mirwes Hakimi</div>
           <ul className="navbar__links">
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
           </ul>
           <a href="#contact" className="navbar__cta">Hire Me</a>
        </nav>
    )
}

export default Navbar;