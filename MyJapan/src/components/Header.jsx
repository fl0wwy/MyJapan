import React from 'react'
import { scrollToSection } from './Navbar'
import { FaMapMarkedAlt } from "react-icons/fa";
import { GrGallery } from "react-icons/gr";
import { IoInformation } from "react-icons/io5";

function Header() {
  return (
    <header>
        <h1>My<span>Japan</span></h1>
        <h3>A solo trip by <span>Bar Ben Waiss</span></h3>
        <p>In 7 weeks I crossed Japan from <big>Toyko</big> to <big>Takachiho</big>, chasing temples, nature, trains and quiet streets. This is the map of that journey.</p>
        <div className="headerButtons">
          <button onClick={() => scrollToSection(document.getElementById('map'))}><FaMapMarkedAlt /> <p>Map</p></button>
          <button onClick={() => scrollToSection(document.getElementById('gallery'))}><GrGallery /> <p>Gallery</p></button>
          <button onClick={() => scrollToSection(document.getElementById('about'))}><IoInformation /> <p>About</p></button>
        </div>
        
    </header>
  )
}

export default Header