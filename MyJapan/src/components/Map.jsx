import { react, useRef } from 'react'
import ReactDOMServer from "react-dom/server";
import { FaToriiGate } from "react-icons/fa";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import { cityStops } from '../data/cityStops'
import { scrollToSection } from './Navbar';

// Fix Leaflet icon issue
const defaultIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});
L.Marker.prototype.options.icon = defaultIcon;

const toriiIcon = L.divIcon({
  className: "",
  html: ReactDOMServer.renderToString(
    <FaToriiGate size={28} color='#D4001E' className='tori'/>
  ),
  iconSize: [28, 28],
  iconAnchor: [14, 28], // middle bottom
});

const japanBounds = [
  [24, 122], // South-West corner (lat, lng)
  [60, 146], // North-East corner
];

const DARK_TILES =
  "https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png";

const LIGHT_TILES =
  "https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png";


function Map({ theme }) {
  const markerRefs = useRef({}); // Marker refs are used for triggering popups outside of MapContainer

  return (
      <section id='map'>
          <div className="timeline">
            <div className="dates">
              {cityStops.map(city => (
                
                <p key={city.id} onClick={() => {markerRefs.current[city.id]?.openPopup();}}>
                  {city.start.substring(0, 3)} {city.start.slice(-9, -4)}{city.name}<span style={{color: 'white'}}>|</span></p>
              ))}
            </div>
          </div>  
          <div className="mapContainer">
              <MapContainer 
              center={[38.2048, 138.2529]} 
              zoom={5} 
              minZoom={5} 
              maxZoom={15} 
              scrollWheelZoom={false} 
              maxBounds={japanBounds} 
              maxBoundsViscosity={1.0} 
              keepInView={true} 
              autoPan={true} 
              autoPanPadding={[40, 40]} 
              maxWidth={280}>
                
                <TileLayer
                    attribution='&copy; Stadia Maps, &copy; OpenMapTiles &copy; OpenStreetMap'
                    url={theme === "dark" ? DARK_TILES : LIGHT_TILES}
                    style={{zIndex: "0"}}
                />
                {cityStops.map((city) => (
                  <>
                    <Marker
                      key={city.id}
                      position={[city.coords.lat, city.coords.lng]}
                      
                      ref={ref => (markerRefs.current[city.id] = ref)}

                      icon={toriiIcon}
                      >
                      <Popup>
                          <div className="popup-content">
                              <h1>{city.name}</h1>
                              <h3>{city.start === city.end ? "Day trip" : `${city.start} - ${city.end}`}</h3>
                              <p>{city.elaboration}</p>
                              <div className="spacer"></div>
                              {city.attractions && (
                                  <ul>
                                      <h3>Attractions:</h3>
                                      {city.attractions.map((item, i) => (
                                      <li key={i}>{item}</li>
                                      ))}
                                  </ul>
                              )}
                              <div className="spacer"></div>
                              <button onClick={() => {scrollToSection(document.querySelector(`.cityCard#${city.id}`))}}
                                >View in gallery</button>
                          </div>
                      </Popup>
                    </Marker>
                  </>  
                ))}
                <Polyline 
                  positions={cityStops.map(city => [city.coords.lat,city.coords.lng])}
                  pathOptions={{
                  color: "#fa5266",
                  weight: 4,
                  opacity: 0.6,
                }} />
            </MapContainer>
          </div>
          
      </section>
  )
}

export default Map