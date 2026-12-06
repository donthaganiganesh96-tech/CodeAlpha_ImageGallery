/* ==========================================
   LUMINA VISUAL GALLERY - INTERACTIVE JS
========================================== */

const images = [
    {
        id: 1,
        title: "Alpine Mist & Peaks",
        category: "nature",
        location: "Dolomites, Italy",
        exif: "24mm • f/2.8 • 1/500s • ISO 100",
        description: "Dramatic granite peaks emerging through morning cloud inversions.",
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1100&q=85"
    },
    {
        id: 2,
        title: "Emerald Canopy Trail",
        category: "nature",
        location: "Black Forest, Germany",
        exif: "35mm • f/1.8 • 1/250s • ISO 200",
        description: "Sunbeams piercing through dense ancient woodland foliage.",
        src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1100&q=85"
    },
    {
        id: 3,
        title: "Pacific Cobalt Swell",
        category: "nature",
        location: "Big Sur, California",
        exif: "50mm • f/4.0 • 1/1000s • ISO 100",
        description: "Rolling deep-blue ocean waves meeting rugged coastal cliffs.",
        src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1100&q=85"
    },
    {
        id: 4,
        title: "Basalt Falls Cascade",
        category: "nature",
        location: "Skógafoss, Iceland",
        exif: "16mm • f/8.0 • 1/4s • ISO 64",
        description: "Glacial meltwater plunging over mossy volcanic rock formations.",
        src: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1100&q=85"
    },
    {
        id: 5,
        title: "Geometric Glass Facade",
        category: "architecture",
        location: "Tokyo, Japan",
        exif: "28mm • f/5.6 • 1/400s • ISO 100",
        description: "Minimalist angular steel and glass reflecting golden hour light.",
        src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1100&q=85"
    },
    {
        id: 6,
        title: "Metropolis Twilight",
        category: "architecture",
        location: "Manhattan, New York",
        exif: "35mm • f/2.8 • 1/60s • ISO 800",
        description: "High-rise towers illuminating the skyline at blue hour.",
        src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1100&q=85"
    },
    {
        id: 7,
        title: "Oculus Vaulted Atrium",
        category: "architecture",
        location: "Valencia, Spain",
        exif: "14mm • f/7.1 • 1/320s • ISO 100",
        description: "Sweeping white concrete arches and natural skylight symmetry.",
        src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1100&q=85"
    },
    {
        id: 8,
        title: "Brutalist Concrete Lines",
        category: "architecture",
        location: "Zurich, Switzerland",
        exif: "40mm • f/4.5 • 1/500s • ISO 125",
        description: "Bold urban geometry casting crisp architectural shadows.",
        src: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1100&q=85"
    },
    {
        id: 9,
        title: "Bengal Sovereign",
        category: "animals",
        location: "Ranthambore, India",
        exif: "200mm • f/2.8 • 1/1250s • ISO 400",
        description: "A royal Bengal tiger locking eyes through tall golden grass.",
        src: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=1100&q=85"
    },
    {
        id: 10,
        title: "Savannah Patriarch",
        category: "animals",
        location: "Serengeti, Tanzania",
        exif: "300mm • f/4.0 • 1/1000s • ISO 320",
        description: "Close portrait of an African lion resting at dusk.",
        src: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=1100&q=85"
    },
    {
        id: 11,
        title: "Scarlet Macaw Plumage",
        category: "animals",
        location: "Costa Rica",
        exif: "135mm • f/2.0 • 1/800s • ISO 250",
        description: "Vibrant tropical feathers captured in crisp natural detail.",
        src: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=1100&q=85"
    },
    {
        id: 12,
        title: "Autumn Red Fox",
        category: "animals",
        location: "Hokkaido, Japan",
        exif: "180mm • f/2.8 • 1/640s • ISO 320",
        description: "Curious wild fox alert in a quiet woodland clearing.",
        src: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=1100&q=85"
    }
];

// State
let currentCategory = "all";
let searchQuery = "";
let currentImageIndex = 0;
let activeImages = [];
let favorites = JSON.parse(localStorage.getItem("lumina_favorites") || "[]");

// DOM Elements
const gallery = document.getElementById("gallery");
const filterButtons = document.querySelectorAll(".filters button");
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search");
const viewButtons = document.querySelectorAll(".view-btn");
const themeToggle = document.getElementById("theme-toggle");
const toastEl = document.getElementById("toast");

// Build Pro Lightbox
const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.setAttribute("role", "dialog");
lightbox.setAttribute("aria-modal", "true");
lightbox.innerHTML = `
    <div class="lightbox-topbar">
        <span class="lightbox-counter" id="lightbox-counter">1 / 12</span>
        <div class="lightbox-tools">
            <button id="zoom-btn" title="Toggle Zoom">🔍 <span>Zoom</span></button>
            <button id="fav-lightbox-btn" title="Favorite">♥ <span>Save</span></button>
            <button id="download-btn" title="Download Image">⬇ <span>Download</span></button>
            <button class="close-btn" aria-label="Close Lightbox">✕</button>
        </div>
    </div>

    <button class="nav-arrow prev-btn" aria-label="Previous image">&#10094;</button>

    <div class="lightbox-stage">
        <div class="lightbox-img-wrapper">
            <img id="lightbox-image" src="" alt="Preview">
        </div>
        <div class="lightbox-caption">
            <h3 id="lightbox-title"></h3>
            <p id="lightbox-description"></p>
            <div class="lightbox-exif" id="lightbox-exif"></div>
        </div>
        <div class="lightbox-thumbs" id="lightbox-thumbs"></div>
    </div>

    <button class="nav-arrow next-btn" aria-label="Next image">&#10095;</button>
`;
document.body.appendChild(lightbox);

const lightboxImage = document.getElementById("lightbox-image");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDescription = document.getElementById("lightbox-description");
const lightboxExif = document.getElementById("lightbox-exif");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxThumbs = document.getElementById("lightbox-thumbs");
const zoomBtn = document.getElementById("zoom-btn");
const favLightboxBtn = document.getElementById("fav-lightbox-btn");
const downloadBtn = document.getElementById("download-btn");

// Toast Notification Helper
let toastTimer;
function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

// Update Category Badges
function updateCounts() {
    document.getElementById("count-all").textContent = images.length;
    document.getElementById("count-nature").textContent = images.filter(i => i.category === "nature").length;
    document.getElementById("count-architecture").textContent = images.filter(i => i.category === "architecture").length;
    document.getElementById("count-animals").textContent = images.filter(i => i.category === "animals").length;
    document.getElementById("count-favorites").textContent = favorites.length;
}

// Toggle Favorite
function toggleFavorite(id, event) {
    if (event) event.stopPropagation();
    const index = favorites.indexOf(id);
    if (index === -1) {
        favorites.push(id);
        showToast("Added to Favorites ♥");
    } else {
        favorites.splice(index, 1);
        showToast("Removed from Favorites");
    }
    localStorage.setItem("lumina_favorites", JSON.stringify(favorites));
    updateCounts();
    renderGallery();
    if (lightbox.classList.contains("active")) updateLightboxFavButton();
}

// Render Gallery
function renderGallery() {
    gallery.innerHTML = "";

    const filtered = images.filter(img => {
        const matchesCategory =
            currentCategory === "all" ||
            (currentCategory === "favorites" ? favorites.includes(img.id) : img.category === currentCategory);

        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
            !q ||
            img.title.toLowerCase().includes(q) ||
            img.description.toLowerCase().includes(q) ||
            img.location.toLowerCase().includes(q) ||
            img.category.toLowerCase().includes(q);

        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        gallery.innerHTML = `
            <div class="no-images">
                <h3>No matching photographs found</h3>
                <p>Try clearing your search filter or exploring another category.</p>
            </div>
        `;
        return;
    }

    filtered.forEach((image, idx) => {
        const isFav = favorites.includes(image.id);
        const card = document.createElement("article");
        card.className = "image-card";
        card.style.animationDelay = `${idx * 45}ms`;

        card.innerHTML = `
            <div class="card-top-actions">
                <span class="category-pill">${image.category}</span>
                <button class="fav-btn ${isFav ? "saved" : ""}" aria-label="Save to favorites" title="Save to Favorites">
                    ♥
                </button>
            </div>
            <img src="${image.src}" alt="${image.title}" loading="lazy">
            <div class="image-overlay">
                <h3>${image.title}</h3>
                <p>${image.description}</p>
                <span class="meta-tag">📍 ${image.location}</span>
            </div>
        `;

        const imgEl = card.querySelector("img");
        imgEl.addEventListener("load", () => card.classList.add("loaded"));
        imgEl.addEventListener("error", () => {
            card.classList.add("loaded");
            imgEl.alt = "Image unavailable";
        });

        card.querySelector(".fav-btn").addEventListener("click", (e) => toggleFavorite(image.id, e));
        card.addEventListener("click", () => {
            currentImageIndex = idx;
            openLightbox(filtered);
        });

        gallery.appendChild(card);
    });
}

// Lightbox Controls
function openLightbox(list) {
    activeImages = list;
    buildThumbnails();
    showLightboxImage();
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function buildThumbnails() {
    lightboxThumbs.innerHTML = "";
    activeImages.forEach((img, i) => {
        const thumb = document.createElement("img");
        thumb.src = img.src;
        thumb.alt = img.title;
        thumb.addEventListener("click", () => {
            currentImageIndex = i;
            showLightboxImage();
        });
        lightboxThumbs.appendChild(thumb);
    });
}

function updateLightboxFavButton() {
    const current = activeImages[currentImageIndex];
    if (!current) return;
    const isSaved = favorites.includes(current.id);
    favLightboxBtn.innerHTML = isSaved ? "♥ <span>Saved</span>" : "♡ <span>Save</span>";
    favLightboxBtn.style.background = isSaved ? "var(--heart-color)" : "";
}

function showLightboxImage() {
    const image = activeImages[currentImageIndex];
    if (!image) return;

    lightboxImage.classList.remove("zoomed");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.title;
    lightboxTitle.textContent = image.title;
    lightboxDescription.textContent = `${image.description} — ${image.location}`;
    lightboxExif.textContent = `📷 ${image.exif}`;
    lightboxCounter.textContent = `${currentImageIndex + 1} / ${activeImages.length}`;

    updateLightboxFavButton();

    const thumbs = lightboxThumbs.querySelectorAll("img");
    thumbs.forEach((t, i) => t.classList.toggle("active-thumb", i === currentImageIndex));
}

function nextImage() {
    if (!activeImages.length) return;
    currentImageIndex = (currentImageIndex + 1) % activeImages.length;
    showLightboxImage();
}

function previousImage() {
    if (!activeImages.length) return;
    currentImageIndex = (currentImageIndex - 1 + activeImages.length) % activeImages.length;
    showLightboxImage();
}

function closeLightbox() {
    lightbox.classList.remove("active");
    lightboxImage.classList.remove("zoomed");
    document.body.style.overflow = "";
}

// Event Listeners
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.category;
        renderGallery();
    });
});

searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", !searchQuery);
    renderGallery();
});

clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderGallery();
});

viewButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        viewButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const layout = btn.dataset.layout;
        gallery.className = `gallery ${layout}`;
    });
});

themeToggle.addEventListener("click", () => {
    const html = document.documentElement;
    const isDark = html.getAttribute("data-theme") === "dark";
    html.setAttribute("data-theme", isDark ? "light" : "dark");
    themeToggle.querySelector(".theme-icon").textContent = isDark ? "🌙" : "☀️";
});

lightbox.querySelector(".next-btn").addEventListener("click", nextImage);
lightbox.querySelector(".prev-btn").addEventListener("click", previousImage);
lightbox.querySelector(".close-btn").addEventListener("click", closeLightbox);

zoomBtn.addEventListener("click", () => lightboxImage.classList.toggle("zoomed"));
lightboxImage.addEventListener("click", () => lightboxImage.classList.toggle("zoomed"));

favLightboxBtn.addEventListener("click", () => {
    const current = activeImages[currentImageIndex];
    if (current) toggleFavorite(current.id);
});

downloadBtn.addEventListener("click", async () => {
    const current = activeImages[currentImageIndex];
    if (!current) return;
    try {
        const res = await fetch(current.src);
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${current.title.toLowerCase().replace(/\s+/g, "-")}.jpg`;
        a.click();
        URL.revokeObjectURL(url);
        showToast("Download started ⬇");
    } catch {
        window.open(current.src, "_blank");
    }
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") previousImage();
});

// Touch Swipe Support in Lightbox
let touchStartX = 0;
lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 50) {
        diff < 0 ? nextImage() : previousImage();
    }
}, { passive: true });

// Init
updateCounts();
renderGallery();