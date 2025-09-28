// script.js - JavaScript enhancements for the Durban travel website

// ===== GLOBAL VARIABLES =====
const destinationInfo = {
    name: "Durban",
    history: "Durban was founded in 1824 when a party of 25 British men arrived aboard the Salisbury. Originally called Port Natal, it was renamed in 1835 after Sir Benjamin D'Urban, the governor of the Cape Colony.",
    culture: "Durban has a rich cultural tapestry with strong Zulu, Indian, and British influences. This is reflected in its cuisine, festivals, and daily life. The city is famous for its bunny chow, a hollowed-out loaf of bread filled with curry.",
    attractions: [
        "uShaka Marine World - One of the largest aquariums in the world",
        "Golden Mile - A popular beachfront promenade",
        "Moses Mabhida Stadium - Iconic stadium with a sky car ride",
        "Victoria Street Market - Vibrant Indian market with spices and crafts",
        "Botanic Gardens - Oldest surviving botanic garden in Africa"
    ]
};

const funFacts = [
    "Durban has the busiest port in South Africa and one of the busiest in the Southern Hemisphere.",
    "The city has the largest Indian population outside of India.",
    "Durban's climate is subtropical with warm winters and hot, humid summers.",
    "The 'Bunny Chow' was invented in Durban's Indian community in the 1940s.",
    "Durban is home to the world's tallest bungee swing from the Moses Mabhida Stadium.",
    "The city hosts the largest cycling race in the world, the Durban July.",
    "Durban's beachfront is known as the 'Golden Mile' and stretches for 6 kilometers."
];

// Updated image paths to use relative paths
const galleryImages = [
    { src: "../images/durban-beach.jpg", alt: "Durban Beach", category: "beaches" },
    { src: "../images/durban-skyline.jpg", alt: "Durban Skyline", category: "city" },
    { src: "../images/ushaka-marine.jpg", alt: "uShaka Marine World", category: "attractions" },
    { src: "../images/Durban Beachfront.jpg", alt: "Durban Beachfront", category: "beaches" },
    { src: "../images/moses-mabhida.jpg", alt: "Moses Mabhida Stadium", category: "attractions" },
    { src: "../images/botanic-gardens.jpeg", alt: "Durban Botanic Gardens", category: "nature" },
    { src: "../images/victoria-market.jpeg", alt: "Victoria Street Market", category: "shopping" },
    { src: "../images/durban-port.jpeg", alt: "Durban Port", category: "city" }
];

// Slideshow images for home page
const slideshowImages = [
    { src: "images/durban-beach.jpg", alt: "Durban Beach" },
    { src: "images/durban-skyline.jpg", alt: "Durban Skyline" },
    { src: "images/ushaka-marine.jpg", alt: "uShaka Marine World" },
    { src: "images/moses-mabhida.jpg", alt: "Moses Mabhida Stadium" }
];

// ===== UTILITY FUNCTIONS =====
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function getRandomFact() {
    const randomIndex = Math.floor(Math.random() * funFacts.length);
    return funFacts[randomIndex];
}

function formatDate(date) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
}

// ===== PAGE 1 - HOME PAGE FUNCTIONALITY =====
function initHomePage() {
    // Dynamic welcome message with current date and time
    const welcomeElement = document.getElementById('welcome-message');
    if (welcomeElement) {
        const now = new Date();
        welcomeElement.textContent = `Welcome to Durban! Today is ${formatDate(now)}`;
    }

    // Background color changer
    const colorButton = document.getElementById('color-changer');
    if (colorButton) {
        colorButton.addEventListener('click', function() {
            document.body.style.backgroundColor = getRandomColor();
        });
    }

    // Image slideshow
    initSlideshow();
}

function initSlideshow() {
    let currentSlide = 0;
    const slideImage = document.getElementById('slide-image');
    const prevButton = document.getElementById('prev-slide');
    const nextButton = document.getElementById('next-slide');
    
    if (!slideImage) return;
    
    function showSlide(index) {
        if (index < 0) index = slideshowImages.length - 1;
        if (index >= slideshowImages.length) index = 0;
        
        currentSlide = index;
        slideImage.src = slideshowImages[currentSlide].src;
        slideImage.alt = slideshowImages[currentSlide].alt;
    }
    
    if (prevButton) {
        prevButton.addEventListener('click', () => showSlide(currentSlide - 1));
    }
    
    if (nextButton) {
        nextButton.addEventListener('click', () => showSlide(currentSlide + 1));
    }
    
    // Auto-advance slides every 5 seconds
    let slideInterval = setInterval(() => showSlide(currentSlide + 1), 5000);
    
    // Pause auto-advancement when user interacts with controls
    const controls = [prevButton, nextButton, slideImage];
    controls.forEach(control => {
        if (control) {
            control.addEventListener('mouseenter', () => clearInterval(slideInterval));
            control.addEventListener('mouseleave', () => {
                slideInterval = setInterval(() => showSlide(currentSlide + 1), 5000);
            });
        }
    });
    
    // Initialize first slide
    showSlide(0);
}

// ===== PAGE 2 - ABOUT PAGE FUNCTIONALITY =====
function initAboutPage() {
    // Display destination info using template literals
    const infoContainer = document.getElementById('destination-info');
    if (infoContainer) {
        infoContainer.innerHTML = `
            <h3>About ${destinationInfo.name}</h3>
            <p><strong>History:</strong> ${destinationInfo.history}</p>
            <p><strong>Culture:</strong> ${destinationInfo.culture}</p>
            <h4>Top Attractions:</h4>
            <ul>
                ${destinationInfo.attractions.map(attraction => `<li>${attraction}</li>`).join('')}
            </ul>
        `;
    }

    // Show More/Less functionality
    const toggleButton = document.getElementById('toggle-info');
    const extraInfo = document.getElementById('extra-info');
    
    if (toggleButton && extraInfo) {
        // Hide extra info initially
        extraInfo.style.display = 'none';
        
        toggleButton.addEventListener('click', function() {
            if (extraInfo.style.display === 'none') {
                extraInfo.style.display = 'block';
                toggleButton.textContent = 'Show Less';
            } else {
                extraInfo.style.display = 'none';
                toggleButton.textContent = 'Show More';
            }
        });
    }

    // Random fun fact display
    const factElement = document.getElementById('random-fact');
    if (factElement) {
        factElement.textContent = getRandomFact();
    }
}

// ===== PAGE 3 - GALLERY PAGE FUNCTIONALITY =====
function initGalleryPage() {
    // Create gallery grid dynamically
    const galleryContainer = document.getElementById('gallery-container');
    if (galleryContainer) {
        // Clear any existing content
        galleryContainer.innerHTML = '';
        
        // Create image elements
        galleryImages.forEach((image, index) => {
            const imgElement = document.createElement('div');
            imgElement.className = 'gallery-item';
            imgElement.setAttribute('data-category', image.category);
            imgElement.innerHTML = `
                <img src="${image.src}" alt="${image.alt}" data-index="${index}">
                <div class="image-caption">${image.alt}</div>
            `;
            galleryContainer.appendChild(imgElement);
        });
        
        // Add hover effects
        addHoverEffects();
        
        // Initialize lightbox
        initLightbox();
        
        // Initialize filter buttons
        initGalleryFilters();
    }
}

function addHoverEffects() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

function initLightbox() {
    // Check if lightbox already exists
    let lightbox = document.getElementById('lightbox');
    
    if (!lightbox) {
        // Create lightbox elements
        lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="close">&times;</span>
                <img id="lightbox-image" src="" alt="">
                <div id="lightbox-caption"></div>
                <button id="prev-btn" class="lightbox-nav">&#10094;</button>
                <button id="next-btn" class="lightbox-nav">&#10095;</button>
            </div>
        `;
        document.body.appendChild(lightbox);
    }
    
    // Lightbox functionality
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = lightbox.querySelector('.close');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    let currentImageIndex = 0;
    
    // Open lightbox when image is clicked
    document.querySelectorAll('.gallery-item img').forEach((img, index) => {
        img.addEventListener('click', function() {
            currentImageIndex = index;
            openLightbox(currentImageIndex);
        });
    });
    
    function openLightbox(index) {
        lightboxImage.src = galleryImages[index].src;
        lightboxCaption.textContent = galleryImages[index].alt;
        lightbox.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
    
    function closeLightbox() {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    }
    
    function navigateLightbox(direction) {
        currentImageIndex += direction;
        if (currentImageIndex < 0) currentImageIndex = galleryImages.length - 1;
        if (currentImageIndex >= galleryImages.length) currentImageIndex = 0;
        openLightbox(currentImageIndex);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => navigateLightbox(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => navigateLightbox(1));
    
    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightbox.style.display === 'block') {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        }
    });
}

function initGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter images
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ===== BONUS: WEATHER API INTEGRATION =====
async function getWeatherData() {
    try {
        // Using Open-Meteo API (free, no API key required)
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-29.8579&longitude=31.0292&current_weather=true');
        const data = await response.json();
        
        if (data.current_weather) {
            const temp = data.current_weather.temperature;
            const weatherCode = data.current_weather.weathercode;
            
            // Convert weather code to description
            const weatherDescriptions = {
                0: "Clear sky",
                1: "Mainly clear",
                2: "Partly cloudy",
                3: "Overcast",
                45: "Fog",
                48: "Depositing rime fog",
                51: "Light drizzle",
                53: "Moderate drizzle",
                55: "Dense drizzle",
                61: "Slight rain",
                63: "Moderate rain",
                65: "Heavy rain",
                80: "Slight rain showers",
                81: "Moderate rain showers",
                82: "Violent rain showers"
            };
            
            const description = weatherDescriptions[weatherCode] || "Unknown weather condition";
            
            return {
                temperature: temp,
                description: description
            };
        }
    } catch (error) {
        console.error('Error fetching weather data:', error);
        return null;
    }
}

function displayWeather() {
    const weatherContainer = document.getElementById('weather-info');
    if (!weatherContainer) return;
    
    weatherContainer.innerHTML = '<p>Loading weather...</p>';
    
    getWeatherData().then(weather => {
        if (weather) {
            weatherContainer.innerHTML = `
                <h3>Current Weather in Durban</h3>
                <p>Temperature: ${weather.temperature}°C</p>
                <p>Condition: ${weather.description}</p>
                <small>Weather data provided by Open-Meteo</small>
            `;
        } else {
            weatherContainer.innerHTML = '<p>Weather information currently unavailable</p>';
        }
    });
}

// ===== INITIALIZATION FUNCTION =====
function initPage() {
    // Determine which page we're on and initialize appropriate functionality
    const path = window.location.pathname;
    const page = path.split("/").pop();
    
    // Initialize weather display on all pages (bonus feature)
    displayWeather();
    
    if (page === 'index.html' || page === '' || page.endsWith('/')) {
        initHomePage();
    } else if (page === 'about.html') {
        initAboutPage();
    } else if (page === 'gallery.html') {
        initGalleryPage();
    }
}

// Initialize when DOM is fully loaded
document.addEventListener('DOMContentLoaded', initPage);
