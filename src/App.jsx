import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import { BrowserRouter as Router, Routes,Route } from 'react-router-dom'
import  ClientOrder  from './pages/ClientOrder'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Router>
      <Routes>

    <Route path="/" element={<Home/>}/>
     <Route path="/dashboard" element={ <Dashboard/>}/>
     <Route path="/clientorder" element={<ClientOrder/>}/>
      </Routes>
      </Router>
    </>
  )
}

export default App
