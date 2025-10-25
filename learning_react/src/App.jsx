import { useState } from 'react'
import {Routes, Route} from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './css/App.css'
import Favourites from './pages/Favourites.jsx'
import MovieCard from './components/MovieCard'
import Home from './pages/Home.jsx'
import Navbar from './components/NavBar.jsx'

function App() {
  return (
    <div>
      <Navbar />
    <main className='main-content'>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/favourites' element={<Favourites />}/>
      </Routes>
    </main>
    </div>
  )
}

export default App;
