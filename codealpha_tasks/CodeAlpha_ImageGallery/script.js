const galleryItems = document.querySelectorAll('.gallery img');
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const close = document.querySelector('.close');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const filterButtons = document.querySelectorAll('.filters button');

let currentIndex = 0;
let filteredItems = [...galleryItems];

// Open lightbox
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        openLightbox(index);
    });
});

function openLightbox(index) {
    currentIndex = index;
    updateLightboxImage();
    lightbox.style.display = 'block';
}

// Close lightbox
close.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Navigation
prev.addEventListener('click', () => {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : filteredItems.length - 1;
    updateLightboxImage();
});

next.addEventListener('click', () => {
    currentIndex = (currentIndex < filteredItems.length - 1) ? currentIndex + 1 : 0;
    updateLightboxImage();
});

function updateLightboxImage() {
    lightboxImg.src = filteredItems[currentIndex].src;
    lightboxImg.alt = filteredItems[currentIndex].alt;
}

// Filtering
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.getAttribute('data-category');
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        filteredItems = (category === 'all') 
            ? [...galleryItems]
            : [...galleryItems].filter(item => item.getAttribute('data-category') === category);

        // Reset gallery display
        galleryItems.forEach(item => {
            item.style.display = (category === 'all' || item.getAttribute('data-category') === category) ? 'block' : 'none';
        });
    });
});

// Default to 'all'
filterButtons[0].click();