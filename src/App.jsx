
import './App.css'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Services from './components/Services';




function App() {


  return (
    <div className='app'>
      <Navbar />
      <Hero/>
      <About/>
      <Projects/>
      <Services/>
    </div>
  )
}

export default App
