
import './App.css'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import PracticeStudentList from './components/practiceStudentList';


function App() {


  return (
    <div className='app'>
      <Navbar />
      <Hero/>
      <About/>
      <Projects/>
      <PracticeStudentList />
     
    </div>
  )
}

export default App
