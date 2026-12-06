# Lumina Visual Gallery | CodeAlpha Frontend Internship (Task 1)

A modern, responsive, and interactive photography showcase built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. Developed as **Task 1** for the **CodeAlpha Frontend Development Internship**, this project goes beyond a basic grid to deliver a studio-grade visual browsing experience.

🔗 **Live Demo:** [https://donthaganiganesh96-tech.github.io/CodeAlpha_ImageGallery/](https://donthaganiganesh96-tech.github.io/CodeAlpha_ImageGallery/)

---

## ✨ Key Features

* **Dual Layout Switcher:** Toggle seamlessly between a dynamic **Masonry Layout** and a **Uniform Grid View**.
* **Live Search & Category Filtering:** Instant filtering by keyword (title, location, mood) combined with category pills displaying live item counts (`All`, `Nature`, `Architecture`, `Wildlife`, `Favorites`).
* **Persistent Favorites (`localStorage`):** Bookmark favorite photographs with heart toggles that remain saved across browser sessions.
* **Pro Interactive Lightbox:**
  * **1.65x Click-to-Zoom** inspection mode
  * **EXIF Camera Metadata** display (focal length, aperture, shutter speed, ISO)
  * **Thumbnail Navigation Strip**, keyboard shortcuts (`ArrowLeft`, `ArrowRight`, `Escape`), and mobile touch-swipe gestures
  * **One-Click Image Download**
* **Adaptive Dark & Light Themes:** Smooth CSS custom-property theme switching with glassmorphism overlays and shimmer loading skeletons.

---

## 🛠️ Tech Stack

* **HTML5:** Semantic structure and accessible ARIA attributes
* **CSS3:** CSS Grid, Multi-column Masonry, CSS Custom Properties (`:root` theming), Flexbox, and keyframe animations
* **JavaScript (ES6+):** DOM manipulation, `localStorage` state persistence, Fetch/Blob downloads, and touch/keyboard event handling

---

## 📂 Project Structure

```text
CodeAlpha_ImageGallery/
├── index.html      # Main semantic markup & toolbar controls
├── style.css       # Responsive themes, masonry/grid layouts & lightbox styling
├── script.js       # Filtering, search, favorites, zoom & lightbox logic
└── README.md       # Project documentation
