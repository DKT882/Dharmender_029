import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './shared/NavBar'
import Home from './features/home/Home'
import About from './features/about/About'
import Contact from './features/contact/Contact'



function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      {/* {window.location.pathname != '/home' || window.location.pathname != '/' && <NavBar></NavBar>} */}
      <NavBar></NavBar>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/home' element={<Home></Home>}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/contact' element={<Contact></Contact>}></Route>
        <Route path='/*' element={<div>Error 404: PageNot Found Try /about or /home or /</div>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
