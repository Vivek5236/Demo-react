import Navbar from './component/Navbar'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Contact from './pages/Contact'
import Hero from './component/Hero'

function App() {
  return (
    <Router>
      <navbar/>
      <Routes>
        <Route path="/hero" element={<Home name="Vivek" age={22} />} />
        <Route path="/about" element={<About />} />
        <Route path='/contact' element={<Contact/>}/>
        <Route path= "/hero" element={<Hero />}/> 
      </Routes>
    </Router>
  )
}

export default App
