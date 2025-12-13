import { React, useEffect } from 'react'
import { WiDaySunny, WiMoonWaxingCrescent3 } from "react-icons/wi";
import { VscCode } from "react-icons/vsc";

export function scrollToSection(section){
    section?.scrollIntoView({ behavior: "smooth", block: "nearest" })
}

function Navbar({ theme, setTheme }) {
    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };
    
    useEffect(() => {
    if (theme === 'light') {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
    } else {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
    }
    }, [theme]);

  return (
    <nav>
        <a href="https://github.com/fl0wwy/MyJapan" target='_blank'><VscCode /></a>

        <div>
            <button onClick={() => scrollToSection(document.querySelector('header'))}>Home</button>
            <button onClick={() => scrollToSection(document.getElementById('map'))}>Map</button>
            <button onClick={() => scrollToSection(document.getElementById('gallery'))}>Gallery</button>
            <button onClick={() => scrollToSection(document.getElementById('about'))}>About</button>
        </div>
        <button
            id="colorMode"
            onClick={toggleTheme}
        >
            {theme === 'light' ? <WiMoonWaxingCrescent3 /> : <WiDaySunny />}
        </button> 
    </nav>
  )
}

export default Navbar