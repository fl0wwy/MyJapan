import { useState } from 'react'
import Navbar from './components/Navbar'
import Header from './components/Header'
import Map from './components/Map'
import Gallery from './components/Gallery'
import About from './components/About'

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") ?? 'dark');

  return (
    <>
      <Navbar theme={theme} setTheme={setTheme}></Navbar>
      <Header></Header>
      <Map theme={theme}></Map>
      <Gallery></Gallery>
      <About></About>
    </>
  )
}

export default App
