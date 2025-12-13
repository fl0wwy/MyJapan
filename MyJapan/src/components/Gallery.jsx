import React, { useState } from 'react'
import { cityStops } from '../data/cityStops'
import { IoCloseOutline } from "react-icons/io5";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import photoStories from '../data/photoStories.json' with { type: 'json' };
import { FaPlay } from "react-icons/fa";

const images = import.meta.glob("../assets/*/*.{jpeg,jpg,png,mov,JPEG,MP4}", { eager: true })

// retrieve image directories from ./assets using import.meta.glob
function getImageDirs() {
  const dict = {};

  Object.entries(images).forEach(([key, mod]) => {
    const folder = key.split("/").at(-2);

    if (!dict[folder]) {
      dict[folder] = [];
    }

    dict[folder].push(mod.default || mod);
  });

  return dict;
}

export const imagePaths = getImageDirs();

// change display mode for elements 
function changeCardDisplay(cardId, media=null) {
    const element = document.getElementById(cardId)

    if (element) {
        const current = element.style.display;
        element.style.display = current === 'none' || current === '' ? 'flex' : 'none';

        // behavior for image scroller  
        if (cardId.includes('scroller')) {
            const elementToRemove = element.querySelector(`video`) ?? element.querySelector(`img`)
            if (elementToRemove) {
                elementToRemove.remove()
            }

            const isVideo = (media ?? "").toLowerCase().endsWith(".mp4");
            const filename = media?.split("/").at(-1);        

            const mediaContent = isVideo ? document.createElement('video') : document.createElement('img')

            if (isVideo) {
                mediaContent.setAttribute("controls", true);
                mediaContent.setAttribute("autoplay", false);
                mediaContent.setAttribute("muted", true);
                mediaContent.setAttribute("playsinline", true);
                mediaContent.setAttribute("loop", true);
            }
            element.appendChild(mediaContent)

            mediaContent.onload = () => {
                const r = mediaContent.getBoundingClientRect();
                mediaContent.style.width = `${Math.round(r.width)}px`;
                mediaContent.style.height = "auto";
            };

            mediaContent.src = media
            mediaContent.alt = filename
        }
    }
}
 
function scrollImage(cardId, paths, jump=1) {
    const element = document.querySelector(`#${cardId}`)
    const media = element.querySelector("img") ?? element.querySelector("video")

    const mediaPath = paths.filter(path => path.includes(media.alt))[0]
    const idx = paths.indexOf(mediaPath)
    if (idx + jump >= 0 && idx + jump < paths.length) {
        if (media) {
            media.remove()  
        }
        
        const filepath = paths[idx + jump].split('/').at(-1)

        const isVideo = filepath.includes(".MP4")
        const newMedia = isVideo ? document.createElement('video') : document.createElement('img')

        if (isVideo) {
            newMedia.setAttribute("controls", true);
            newMedia.setAttribute("autoplay", false);
            newMedia.setAttribute("muted", true);
            newMedia.setAttribute("playsinline", true);
            newMedia.setAttribute("loop", true);
        }

        element.appendChild(newMedia)

        newMedia.src = paths[idx + jump]  
        newMedia.alt = filepath

        return newMedia.src

    }
    return media.src
}

function Gallery() {
    const [currentElaboration, setCurrentElaboration] = useState("")

    const handleElaborationChange = (img) => {
        const folder = img.split("/").at(-2);
        const file = img.split("/").at(-1);

        const entry = photoStories?.[folder]?.[file];

        const story = entry?.story ?? "";
        const date = entry?.date ?? "";

        setCurrentElaboration(`${story}\n${date}`.trim());
    }

  return (
    <section id='gallery'>
        <h1>Gallery</h1>
        <div className="cityCardContainer">
        {cityStops.map((city) => {
          const cityImages = imagePaths[city.id]; 
          const bgImage = cityImages?.filter(image => image.includes('cover'))[0];     

          return (
            <div className="cardContainer">
                <div
                    className="cityCard"
                    id={city.id}
                    style={
                        bgImage ? { backgroundImage: `url(${bgImage})` } : {}
                    }
                    onClick={() => changeCardDisplay(`${city.id}-open`)}
                    >
                    <h3>{city.name}</h3>

                    
                </div>
                <div className="cityCardOpen" id={`${city.id}-open`}>
                    <div className="closeContainer"><IoCloseOutline onClick={() => changeCardDisplay(`${city.id}-open`)}/></div>
                    <h3>{city.name}</h3>
                    <div className="imagesContainer">
                        {cityImages && cityImages.map((media) => {
                            const isVideo = media.includes(".MP4");
                            const filename = media.split("/").at(-1);

                            return (
                                <div className="imageContainer" 
                                onClick={() => {changeCardDisplay(`${city.id}-scroller`, media,); handleElaborationChange(media)}}>
                                    {isVideo ? (
                                        <>
                                            <video muted playsInline preload='metadata' src={media} alt={filename}></video>
                                            <div className="playButton"><FaPlay /></div>
                                        </>
                                    ) : (
                                        <img src={media} alt={filename} loading='lazy'/>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                    <div className="imageScroller" id={`${city.id}-scroller`}>
                        <div className="closeContainer">
                            <IoCloseOutline onClick={() => changeCardDisplay(`${city.id}-scroller`)} style={{top: '10%'}}/></div>
                        <div className="ElaborationContainer"><p id='Elaboration'>{currentElaboration}</p></div>
                        <div className="arrow" id='left' 
                        onClick={() => handleElaborationChange(scrollImage(`${city.id}-scroller`, cityImages, -1))}>
                            <IoIosArrowBack />
                        </div>
                        <div className="arrow" id='right' 
                        onClick={() => handleElaborationChange(scrollImage(`${city.id}-scroller`, cityImages))}>
                            <IoIosArrowForward />
                        </div>
                    </div>
                </div>
            </div>
            
          );
        })}
      </div>
    </section>
  )
}

export default Gallery