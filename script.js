// ===== NAVIGATION FUNCTIONALITY =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (correspondingLink) {
                correspondingLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== SCROLL TO TOP BUTTON =====
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animatable elements
const animateElements = document.querySelectorAll(`
    .achievement-card,
    .award-item,
    .pub-category,
    .pillar-card,
    .timeline-item,
    .media-item
`);

animateElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(element);
});

// ===== GALLERY ANIMATIONS =====
const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-aos-delay') || 0;
            setTimeout(() => {
                entry.target.classList.add('aos-animate');
            }, delay);
            galleryObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.gallery-item').forEach(item => {
    galleryObserver.observe(item);
});

// Gallery lightbox functionality
const galleryItems = document.querySelectorAll('.gallery-item');
let currentImageIndex = 0;

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentImageIndex = index;
        openLightbox(index);
    });
});

function openLightbox(index) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-overlay"></div>
        <div class="lightbox-content">
            <button class="lightbox-close" aria-label="Close lightbox">
                <i class="fas fa-times"></i>
            </button>
            <button class="lightbox-prev" aria-label="Previous image">
                <i class="fas fa-chevron-left"></i>
            </button>
            <button class="lightbox-next" aria-label="Next image">
                <i class="fas fa-chevron-right"></i>
            </button>
            <img src="${galleryItems[index].querySelector('img').src}" alt="Gallery image">
            <div class="lightbox-caption">
                ${galleryItems[index].querySelector('.gallery-content h4').textContent}
            </div>
        </div>
    `;
    
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
    
    // Animate in
    setTimeout(() => {
        lightbox.style.opacity = '1';
        lightbox.querySelector('.lightbox-content').style.transform = 'scale(1)';
    }, 10);
    
    // Close button
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-overlay').addEventListener('click', closeLightbox);
    
    // Navigation
    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
        updateLightboxImage(currentImageIndex);
    });
    
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
        updateLightboxImage(currentImageIndex);
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', handleLightboxKeyboard);
}

function closeLightbox() {
    const lightbox = document.querySelector('.lightbox');
    if (lightbox) {
        lightbox.style.opacity = '0';
        lightbox.querySelector('.lightbox-content').style.transform = 'scale(0.9)';
        setTimeout(() => {
            lightbox.remove();
            document.body.style.overflow = '';
        }, 300);
    }
    document.removeEventListener('keydown', handleLightboxKeyboard);
}

function updateLightboxImage(index) {
    const lightbox = document.querySelector('.lightbox');
    const img = lightbox.querySelector('img');
    const caption = lightbox.querySelector('.lightbox-caption');
    
    img.style.opacity = '0';
    setTimeout(() => {
        img.src = galleryItems[index].querySelector('img').src;
        caption.textContent = galleryItems[index].querySelector('.gallery-content h4').textContent;
        img.style.opacity = '1';
    }, 200);
}

function handleLightboxKeyboard(e) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
        currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
        updateLightboxImage(currentImageIndex);
    }
    if (e.key === 'ArrowRight') {
        currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
        updateLightboxImage(currentImageIndex);
    }
}

// Add lightbox styles dynamically
const lightboxStyles = `
    .lightbox {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .lightbox-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        cursor: pointer;
    }
    
    .lightbox-content {
        position: relative;
        width: auto;
        max-width: 90vw;
        max-height: 90vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 10001;
        transform: scale(0.9);
        transition: transform 0.3s ease;
    }
    
    .lightbox-content img {
        width: auto;
        height: auto;
        max-width: 90vw;
        max-height: 85vh;
        object-fit: contain;
        border-radius: 10px;
        transition: opacity 0.2s ease;
        display: block;
    }
    
    .lightbox-close {
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(139, 69, 19, 0.9);
        border: none;
        color: white;
        font-size: 30px;
        cursor: pointer;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        z-index: 10002;
        backdrop-filter: blur(10px);
    }
    
    .lightbox-close:hover {
        transform: rotate(90deg) scale(1.1);
        background: rgba(139, 69, 19, 1);
    }
    
    .lightbox-prev,
    .lightbox-next {
        position: fixed;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(255, 255, 255, 0.1);
        border: 2px solid white;
        color: white;
        font-size: 24px;
        cursor: pointer;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
        z-index: 10002;
    }
    
    .lightbox-prev {
        left: 30px;
    }
    
    .lightbox-next {
        right: 30px;
    }
    
    .lightbox-prev:hover,
    .lightbox-next:hover {
        background: rgba(139, 69, 19, 0.9);
        transform: translateY(-50%) scale(1.1);
    }
    
    .lightbox-caption {
        color: white;
        text-align: center;
        margin-top: 20px;
        font-size: 18px;
        font-weight: 500;
        max-width: 90vw;
        padding: 0 20px;
    }
    
    @media (max-width: 768px) {
        .lightbox-content img {
            max-width: 95vw;
            max-height: 80vh;
        }
        
        .lightbox-prev {
            left: 10px;
            width: 40px;
            height: 40px;
            font-size: 20px;
        }
        
        .lightbox-next {
            right: 10px;
            width: 40px;
            height: 40px;
            font-size: 20px;
        }
        
        .lightbox-close {
            top: 10px;
            right: 10px;
            width: 40px;
            height: 40px;
            font-size: 24px;
        }
        
        .lightbox-caption {
            font-size: 16px;
            margin-top: 15px;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = lightboxStyles;
document.head.appendChild(styleSheet);

// ===== VIDEO SECTION ANIMATION =====
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'scale(1)';
            videoObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.video-wrapper').forEach(wrapper => {
    wrapper.style.opacity = '0';
    wrapper.style.transform = 'scale(0.95)';
    wrapper.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    videoObserver.observe(wrapper);
});

// ===== COUNTER ANIMATION FOR HERO STATS =====
function animateCounter(element, target, duration = 2000) {
    let startTime = null;
    const startValue = 0;
    
    function animation(currentTime) {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        const currentValue = Math.floor(progress * target);
        element.textContent = currentValue + '+';
        
        if (progress < 1) {
            requestAnimationFrame(animation);
        } else {
            element.textContent = target + '+';
        }
    }
    
    requestAnimationFrame(animation);
}

// Start counter animation when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = document.querySelectorAll('.stat-number');
            const targets = [35, 100, 100, 10000];
            
            statNumbers.forEach((stat, index) => {
                animateCounter(stat, targets[index]);
            });
            
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroObserver.observe(heroSection);
}

// ===== PARALLAX EFFECT FOR HERO SECTION =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ===== TYPING EFFECT FOR HERO SUBTITLE =====
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Start typing effect when page loads
window.addEventListener('load', () => {
    const subtitle = document.querySelector('.hero-subtitle');
    if (subtitle) {
        const originalText = subtitle.textContent;
        typeWriter(subtitle, originalText, 80);
    }
});

// ===== LAZY LOADING FOR IMAGES =====
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ===== TIMELINE ANIMATION =====
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 100);
            timelineObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.timeline-content').forEach((content, index) => {
    content.style.opacity = '0';
    if (index % 2 === 0) {
        content.style.transform = 'translateX(-50px)';
    } else {
        content.style.transform = 'translateX(50px)';
    }
    content.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    timelineObserver.observe(content);
});

// ===== ACHIEVEMENTS CARD HOVER EFFECT =====
const achievementCards = document.querySelectorAll('.achievement-card');

achievementCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// ===== PROGRESSIVE NUMBER REVEAL =====
function revealNumbers() {
    const numbers = document.querySelectorAll('.achievement-card, .award-item, .pub-category');
    
    numbers.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0) scale(1)';
        }, index * 50);
    });
}

// ===== TOOLTIP FUNCTIONALITY =========
document.querySelectorAll('.scroll-to-top').forEach(button => {
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// ===== RESPONSIVE ADJUSTMENTS =====
function adjustForMobile() {
    if (window.innerWidth <= 768) {
        // Mobile-specific adjustments
        document.querySelectorAll('.hero-stats').forEach(stats => {
            stats.style.gridTemplateColumns = 'repeat(2, 1fr)';
        });
    }
}

window.addEventListener('resize', adjustForMobile);
adjustForMobile();

// ===== ACCESSIBILITY ENHANCEMENTS =====
// Add focus visible for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce function for scroll events
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Use debounced scroll handler
window.addEventListener('scroll', debounce(() => {
    highlightNavigation();
}, 10));

// ===== CONSOLE MESSAGE =====
console.log('%c🎓 Prof. Dr. Zareena Sultana Portfolio', 'color: #8B4513; font-size: 20px; font-weight: bold;');
console.log('%cTransforming Education, Empowering Lives', 'color: #CD853F; font-size: 14px;');
console.log('%cWebsite developed with ❤️', 'color: #800020; font-size: 12px;');


// ===== GALLERY SHOW MORE FUNCTIONALITY =====
const showMoreBtn = document.getElementById('showMoreBtn');
const hiddenGalleryItems = document.querySelectorAll('.hidden-gallery-item');

if (showMoreBtn) {
    showMoreBtn.addEventListener('click', () => {
        const isActive = showMoreBtn.classList.contains('active');
        
        if (!isActive) {
            // Show hidden items
            hiddenGalleryItems.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('show');
                }, index * 100); // Stagger animation
            });
            showMoreBtn.classList.add('active');
            showMoreBtn.querySelector('.btn-text').textContent = 'Show Less';
            
            // Smooth scroll to show new items
            setTimeout(() => {
                const firstHiddenItem = document.querySelector('.hidden-gallery-item.show');
                if (firstHiddenItem) {
                    firstHiddenItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 300);
        } else {
            // Hide items
            hiddenGalleryItems.forEach(item => {
                item.classList.remove('show');
            });
            showMoreBtn.classList.remove('active');
            showMoreBtn.querySelector('.btn-text').textContent = 'Show More';
            
            // Scroll back to gallery section
            setTimeout(() => {
                document.getElementById('gallery').scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 300);
        }
    });
}

// ===== DYNAMIC YEAR UPDATE =====
const currentYearElements = document.querySelectorAll('.current-year');
currentYearElements.forEach(element => {
    element.textContent = new Date().getFullYear();
});

// ===== INITIALIZE ALL FUNCTIONS =====
document.addEventListener('DOMContentLoaded', () => {
    highlightNavigation();
    adjustForMobile();
    
    // Initialize AOS (Animate On Scroll) library with enhanced settings
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-out-cubic',
            once: true,
            offset: 120,
            delay: 100,
            anchorPlacement: 'top-bottom',
            disable: false,
            startEvent: 'DOMContentLoaded',
            initClassName: 'aos-init',
            animatedClassName: 'aos-animate',
            useClassNames: false,
            disableMutationObserver: false,
            throttleDelay: 99,
            debounceDelay: 50
        });
        
        // Refresh AOS for gallery items after page load
        setTimeout(() => {
            AOS.refresh();
        }, 500);
    }
    
    // Add entrance animation for gallery items
    const galleryItems = document.querySelectorAll('.gallery-item:not(.hidden-gallery-item)');
    galleryItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            item.style.transition = 'opacity 0.8s ease-out, transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 100 + (index * 100));
    });
});




// ===================================
// Certificate Achievements Section
// ===================================

// Certificate Filter Functionality
document.addEventListener('DOMContentLoaded', function() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const certificateCards = document.querySelectorAll('.certificate-card');
    const visibleCountElement = document.getElementById('visibleCount');

    // Filter certificates by year
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filterYear = this.getAttribute('data-year');
            let visibleCount = 0;

            certificateCards.forEach(card => {
                const cardYear = card.getAttribute('data-year');
                
                if (filterYear === 'all') {
                    card.classList.remove('hidden');
                    visibleCount++;
                } else if (cardYear === filterYear) {
                    card.classList.remove('hidden');
                    visibleCount++;
                } else {
                    card.classList.add('hidden');
                }
            });

            // Update visible count
            if (visibleCountElement) {
                visibleCountElement.textContent = visibleCount;
            }

            // Re-trigger AOS animations for visible cards
            if (typeof AOS !== 'undefined') {
                AOS.refresh();
            }
        });
    });
});

// PDF Viewer Functionality
let currentZoom = 100;
let currentFilePath = '';

function openPDF(pdfPath) {
    const modal = document.getElementById('certificateModal');
    const modalBody = document.getElementById('modalBody');
    const modalTitle = document.getElementById('modalTitle');
    const downloadBtn = document.getElementById('downloadBtn');
    
    if (!modal || !modalBody) return;

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Store current file path for download
    currentFilePath = pdfPath;

    // Extract title from path
    const fileName = pdfPath.split('/').pop().replace('.pdf', '');
    modalTitle.textContent = fileName;

    // Show loading spinner
    modalBody.innerHTML = `
        <div class="loading-spinner">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Loading certificate...</p>
        </div>
    `;

    // Load PDF in iframe using browser's native PDF viewer
    setTimeout(() => {
        modalBody.innerHTML = `<iframe src="${pdfPath}" title="${fileName}"></iframe>`;
    }, 500);

    // Setup download button
    if (downloadBtn) {
        downloadBtn.onclick = function() {
            const link = document.createElement('a');
            link.href = pdfPath;
            link.download = fileName;
            link.click();
        };
    }

    // Reset zoom
    currentZoom = 100;
    updateZoomDisplay();
}

function openImage(imagePath) {
    const modal = document.getElementById('certificateModal');
    const modalBody = document.getElementById('modalBody');
    const modalTitle = document.getElementById('modalTitle');
    const downloadBtn = document.getElementById('downloadBtn');
    
    if (!modal || !modalBody) return;

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Store current file path for download
    currentFilePath = imagePath;

    // Extract title from path
    const fileName = imagePath.split('/').pop();
    modalTitle.textContent = fileName.replace(/\.(jpg|jpeg|png|JPG|JPEG|PNG)/, '');

    // Show loading spinner
    modalBody.innerHTML = `
        <div class="loading-spinner">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Loading certificate...</p>
        </div>
    `;

    // Load image
    setTimeout(() => {
        modalBody.innerHTML = `<img src="${imagePath}" alt="${fileName}" id="modalImage">`;
        
        // Setup zoom functionality for images
        setupImageZoom();
    }, 300);

    // Setup download button
    if (downloadBtn) {
        downloadBtn.onclick = function() {
            const link = document.createElement('a');
            link.href = imagePath;
            link.download = fileName;
            link.click();
        };
    }

    // Reset zoom
    currentZoom = 100;
    updateZoomDisplay();
}

function closeModal() {
    const modal = document.getElementById('certificateModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Clear modal content
        const modalBody = document.getElementById('modalBody');
        if (modalBody) {
            modalBody.innerHTML = '';
        }

        // Reset zoom
        currentZoom = 100;
        updateZoomDisplay();
    }
}

function setupImageZoom() {
    const zoomInBtn = document.getElementById('zoomIn');
    const zoomOutBtn = document.getElementById('zoomOut');
    const modalImage = document.getElementById('modalImage');

    if (zoomInBtn && modalImage) {
        zoomInBtn.onclick = function() {
            if (currentZoom < 300) {
                currentZoom += 25;
                modalImage.style.transform = `scale(${currentZoom / 100})`;
                updateZoomDisplay();
            }
        };
    }

    if (zoomOutBtn && modalImage) {
        zoomOutBtn.onclick = function() {
            if (currentZoom > 50) {
                currentZoom -= 25;
                modalImage.style.transform = `scale(${currentZoom / 100})`;
                updateZoomDisplay();
            }
        };
    }
}

function updateZoomDisplay() {
    const zoomLevel = document.getElementById('zoomLevel');
    if (zoomLevel) {
        zoomLevel.textContent = currentZoom + '%';
    }
}

// Close modal on ESC key press
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Prevent body scroll when modal is open
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('certificateModal');
    if (modal) {
        modal.addEventListener('wheel', function(e) {
            if (e.target === modal || e.target.classList.contains('modal-overlay')) {
                e.preventDefault();
            }
        }, { passive: false });
    }
});

// Add smooth scroll behavior for certificates navigation link
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('a[href="#certificates"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const certificatesSection = document.getElementById('certificates');
            if (certificatesSection) {
                certificatesSection.scrollIntoView({ behavior: 'smooth' });
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(navLink => {
                    navLink.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
});
