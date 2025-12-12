# 🇯🇵 Japan Journey — Interactive Travel Archive

An interactive, map-based website that documents my seven-week solo trip across Japan.  
This project combines storytelling, photography, and code into a personal digital archive — not a travel guide, but a memory.

The site allows users to explore the journey geographically and chronologically, with photos, videos, and written reflections tied to each location.

---

## ✨ Features

- 🗺 **Interactive map of Japan** built with Leaflet  
- 📍 Clickable city markers with detailed stories and media  
- 🖼 **Gallery system** with image & video support  
- 🎞 Full-screen media scroller for immersive viewing  
- 🕰 Chronological ordering using original media metadata  
- 🌙 Light / Dark mode toggle  
- 📱 Responsive design for desktop and mobile  
- 🧭 Planned animated timeline showing the full journey path  

---

## 🛠 Tech Stack

- **React** (Vite)
- **Leaflet** (maps)
- **JavaScript (ES6)**
- **CSS** (custom responsive layout & animations)
- **Python** (offline media processing & metadata handling)

Media is served directly from the `assets/` directory to preserve quality and avoid bundler limitations.

---

## 📂 Project Structure (simplified)

```
MyJapan/
    src/
        assets/
            tokyo/
            kyoto/
            ...
            sort.py
        components/
        data/
        App.jsx
        index.css
```

- Images and videos are organized by city  
- Media filenames are timestamp-based for reliable chronological sorting  
- City data (coordinates, descriptions, attractions) is separated into reusable data files  

---

## 🧠 Design Philosophy

This project was intentionally built to feel **quiet, minimal, and personal**.

- No autoplay music  
- No aggressive animations  
- No “travel blog” clichés  

The focus is on:
- space  
- pacing  
- visual clarity  
- and emotional weight  

The map comes first.  
The story unfolds naturally.  
The About section closes the journey.

---

## 📸 Media Handling

- Original photos were exported unmodified  
- HEIC images were converted to web-friendly formats  
- Videos are displayed conditionally based on file type  
- Media is ordered chronologically using EXIF metadata  

---

## 🚧 Work in Progress

Planned improvements:

- Animated timeline path across the map  
- Optional city filtering  
- Subtle transition animations between locations  

---

## 👤 Author

**Bar Ben Waiss**  
Computer Science student · Developer · Traveler

Built as a personal programming project and creative archive.

---

## 📜 License

This project is shared for educational and personal inspiration purposes.  
All photos and written content are personal and not licensed for reuse.
