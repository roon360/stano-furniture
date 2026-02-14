// Product Data Array
const products = [
    {
        id: 'P1',
        filename: 'sofa 1.png',
        title: 'Modern 6-Seater Comfort Set',
        hiddenDescription: 'Experience ultimate luxury with this spacious 6-seater sofa set. Perfect for large families or those who love hosting guests. Features premium fabric, deep cushions, and a modern design that elevates any living room. Available in multiple color options to match your home decor.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P1 (sofa 1.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P1 (sofa 1.png).'
    },
    {
        id: 'P2',
        filename: 'sofa 2.png',
        title: 'Elegant 7-Seater Premium Dining Set',
        hiddenDescription: 'A sophisticated dining set designed to bring style and functionality to your dining space. This set includes a spacious dining table and seven comfortable chairs, crafted with quality materials for durability and everyday use. Ideal for family meals and entertaining guests, it combines timeless design with practical comfort to elevate your home..',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P2 (sofa 2.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P2 (sofa 2.png).'
    },
    {
        id: 'P3',
        filename: 'sofa 3.png',
        title: 'Modern Luxury Bed ',
        hiddenDescription: 'Upgrade your bedroom with this contemporary luxury bed, crafted for comfort and visual appeal. Built with a strong structure and refined finishes, it delivers reliable support while elevating your interior décor. Ideal for modern living spaces, this bed balances functionality, comfort, and timeless style. ',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P3 (sofa 3.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P3 (sofa 3.png).'
    },
    {
        id: 'P4',
        filename: 'sofa 4.png',
        title: 'Classic 7-Seater Family Set',
        hiddenDescription: 'A beautiful 7-seater sofa set designed for families who value both style and functionality. With generous seating space, premium materials, and a classic design, this set becomes the centerpiece of your living room. Perfect for movie nights and family gatherings.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P4 (sofa 4.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P4 (sofa 4.png).'
    },
    {
        id: 'P5',
        filename: 'sofa 5.png',
        title: 'Stylish 6-Seater Modern Sofa',
        hiddenDescription: 'This 6-seater sofa brings modern sophistication to your home. Featuring clean lines, comfortable cushions, and premium finish, it\'s designed for those who appreciate contemporary elegance. Available in various colors to complement your interior design.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P5 (sofa 5.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P5 (sofa 5.png).'
    },
    {
        id: 'P6',
        filename: 'sofa 6.png',
        title: 'Premium 8-Seater Grand Set',
        hiddenDescription: 'The ultimate statement piece for spacious living rooms. This grand 8-seater sofa set offers maximum seating capacity with luxurious comfort. Perfect for large families or those who frequently entertain. Premium quality materials ensure durability and long-lasting beauty.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P6 (sofa 6.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P6 (sofa 6.png).'
    },
    {
        id: 'P7',
        filename: 'sofa 7.png',
        title: 'Comfortable 6-Seater Relaxation Set',
        hiddenDescription: 'Designed for ultimate relaxation, this 6-seater sofa set features extra-deep cushions and premium fabric. The ergonomic design supports your body perfectly, making it ideal for long evenings of relaxation. Transform your living room into a comfort zone.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P7 (sofa 7.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P7 (sofa 7.png).'
    },
    {
        id: 'P8',
        filename: 'sofa 8.png',
        title: 'Elegant 8-Seater Premium Collection',
        hiddenDescription: 'A stunning 8-seater sofa that combines luxury with practicality. This piece features exquisite craftsmanship, premium materials, and a design that never goes out of style. Perfect for creating a sophisticated living space that impresses guests and provides daily comfort.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P8 (sofa 8.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P8 (sofa 8.png).'
    },
    {
        id: 'P9',
        filename: 'sofa 9.png',
        title: 'Modern 8-Seater Compact Luxury',
        hiddenDescription: 'Perfect for modern apartments and smaller spaces, this 8-seater sofa doesn\'t compromise on luxury. Features contemporary design, premium comfort, and space-efficient dimensions. Ideal for young professionals and small families seeking style and functionality.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P9 (sofa 9.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P9 (sofa 9.png).'
    },
    {
        id: 'P10',
        filename: 'sofa 10.png',
        title: 'Classic 6-Seater Traditional Elegance',
        hiddenDescription: 'Embrace traditional elegance with this beautifully crafted 6-seater sofa set. Featuring timeless design elements, premium upholstery, and exceptional comfort, this set brings warmth and sophistication to your home. Perfect for those who appreciate classic style.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P10 (sofa 10.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P10 (sofa 10.png).'
    },
    {
        id: 'P11',
        filename: 'sofa 11.png',
        title: 'Luxury 6-Seater Grand Collection',
        hiddenDescription: 'The pinnacle of luxury and comfort, this expansive 6-seater sofa set is designed for the most spacious living rooms. With premium materials, exceptional craftsmanship, and generous seating, it\'s perfect for large families and those who love to entertain. Make a statement with this grand centerpiece.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P11 (sofa 11.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P11 (sofa 11.png).'
    }
];

// WhatsApp base URL
const WHATSAPP_BASE = 'https://wa.me/254703124218';

// Product URL hash prefix (each product has its own URL: #product/P1, #product/P2, ...)
const PRODUCT_HASH_PREFIX = '#product/';

function getProductIdFromHash() {
    const hash = window.location.hash;
    if (!hash || !hash.startsWith(PRODUCT_HASH_PREFIX)) return null;
    return hash.slice(PRODUCT_HASH_PREFIX.length).trim() || null;
}

function openModalForProductId(productId) {
    const product = products.find(p => p.id === productId);
    if (product) openModal(product);
}

// Helper function to encode image filename (handles spaces)
function encodeImagePath(filename) {
    return encodeURIComponent(filename);
}

// Helper function to create WhatsApp link
function createWhatsAppLink(message) {
    const encodedMessage = encodeURIComponent(message);
    return `${WHATSAPP_BASE}?text=${encodedMessage}`;
}

// Helper function to get image path
function getImagePath(filename) {
    const encoded = encodeImagePath(filename);
    return `images/${encoded}`;
}

// Render product gallery
function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;

    galleryGrid.innerHTML = products.map(product => {
        const imagePath = getImagePath(product.filename);
        const productUrl = PRODUCT_HASH_PREFIX + product.id;
        return `
            <a href="${productUrl}" class="product-card" data-product-id="${product.id}" data-product-url="${productUrl}" aria-label="View details for ${product.title}">
                <img src="${imagePath}" alt="${product.title}" class="product-card-image" loading="lazy">
                <div class="product-card-label">Tap to view details</div>
            </a>
        `;
    }).join('');

    // Add click event listeners to product cards (prevent default and open modal so we control URL)
    const productCards = galleryGrid.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const productId = card.getAttribute('data-product-id');
        const product = products.find(p => p.id === productId);

        if (product) {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                window.location.hash = PRODUCT_HASH_PREFIX + product.id;
                openModal(product);
            });

            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    window.location.hash = PRODUCT_HASH_PREFIX + product.id;
                    openModal(product);
                }
            });
        }
    });
}

// Build WhatsApp order message from product and form details
function buildOrderMessage(product, formData) {
    const name = (formData.get('order-name') || '').trim() || 'Customer';
    const phone = (formData.get('order-phone') || '').trim();
    const notes = (formData.get('order-notes') || '').trim();
    let msg = `Hi Stano Flex Furniture,\n\nI'm ${name}.`;
    if (phone) msg += `\nPhone: ${phone}`;
    msg += `\n\nI'm interested in: ${product.title} (${product.id}).`;
    if (notes) msg += `\n\n${notes}`;
    msg += '\n\nPlease share price, colors, size, and delivery details.';
    return msg;
}

// Open product modal (with order form and URL update)
function openModal(product) {
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');

    if (!modal || !modalBody) return;

    const imagePath = getImagePath(product.filename);
    const moreLink = createWhatsAppLink(product.whatsappMessageMore);

    // Update URL so this product has its own shareable link
    history.replaceState(null, '', PRODUCT_HASH_PREFIX + product.id);

    modalBody.innerHTML = `
        <img src="${imagePath}" alt="${product.title}" class="modal-image">
        <h2 class="modal-title" id="modalTitle">${product.title}</h2>
        <p class="modal-description">${product.hiddenDescription}</p>
        <button type="button" class="btn btn-gold btn-get-yours" id="modalGetYoursBtn">Get yours now</button>
        <form class="order-form" id="productOrderForm" novalidate>
            <label for="order-name">Your name <span class="required">*</span></label>
            <input type="text" id="order-name" name="order-name" class="order-input" required placeholder="e.g. John Kamau" autocomplete="name">
            <label for="order-phone">Phone (optional)</label>
            <input type="tel" id="order-phone" name="order-phone" class="order-input" placeholder="e.g. 07XX XXX XXX" autocomplete="tel">
            <label for="order-notes">Notes (optional)</label>
            <textarea id="order-notes" name="order-notes" class="order-input order-textarea" placeholder="Preferred color, delivery area, etc." rows="2"></textarea>
        </form>
        <div class="modal-ctas">
            <button type="submit" form="productOrderForm" class="btn btn-primary btn-whatsapp" id="modalWhatsAppBtn">
                Send via WhatsApp
            </button>
            <a href="${moreLink}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer" aria-label="Request more photos like ${product.title}">
                Request More Photos Like This
            </a>
        </div>
    `;

    const form = modalBody.querySelector('#productOrderForm');
    const whatsappBtn = modalBody.querySelector('#modalWhatsAppBtn');

    if (form && whatsappBtn) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const message = buildOrderMessage(product, formData);
            const url = createWhatsAppLink(message);
            window.open(url, '_blank', 'noopener,noreferrer');
        });
    }

    const getYoursBtn = modalBody.querySelector('#modalGetYoursBtn');
    if (getYoursBtn && form) {
        getYoursBtn.addEventListener('click', () => {
            form.scrollIntoView({ behavior: 'smooth', block: 'start' });
            modalBody.querySelector('#order-name')?.focus();
        });
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');

    const closeButton = document.getElementById('modalClose');
    if (closeButton) closeButton.focus();

    document.body.style.overflow = 'hidden';
}

// Close product modal and clear product hash from URL
function closeModal() {
    const modal = document.getElementById('productModal');
    if (!modal) return;

    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // Remove product hash so URL is clean (back button won’t reopen modal)
    const path = window.location.pathname + window.location.search;
    if (window.history.replaceState) {
        window.history.replaceState(null, '', path || window.location.pathname || '/');
    } else {
        window.location.hash = '';
    }

    const activeCard = document.querySelector('.product-card[data-focused="true"]');
    if (activeCard) {
        activeCard.removeAttribute('data-focused');
        activeCard.focus();
    }
}

// Initialize modal event listeners
function initModal() {
    const modal = document.getElementById('productModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');

    if (!modal) return;

    // Close on overlay click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // Close on close button click
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Trap focus within modal for accessibility
    modal.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            const focusableElements = modal.querySelectorAll(
                'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            );
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    });
}

// Track which product card opened the modal (for focus return)
document.addEventListener('click', (e) => {
    const productCard = e.target.closest('.product-card');
    if (productCard) productCard.setAttribute('data-focused', 'true');
});

// Open product from URL on load and when hash changes (each product has its own URL)
function initProductUrl() {
    function checkHash() {
        const id = getProductIdFromHash();
        if (id) openModalForProductId(id);
        else {
            const modal = document.getElementById('productModal');
            if (modal && modal.classList.contains('active')) closeModal();
        }
    }
    if (getProductIdFromHash()) openModalForProductId(getProductIdFromHash());
    window.addEventListener('hashchange', checkHash);
}

// Top Navigation Functions
function initTopNavigation() {
    const topbar = document.getElementById('topbar');
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const brandLink = document.querySelector('.brand-link');

    // Mobile menu toggle
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
            menuBtn.setAttribute('aria-expanded', !isExpanded);
            nav.classList.toggle('active');
            document.body.classList.toggle('menu-open');
            document.body.style.overflow = isExpanded ? '' : 'hidden';
        });

        // Close menu when clicking nav links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    menuBtn.setAttribute('aria-expanded', 'false');
                    nav.classList.remove('active');
                    document.body.classList.remove('menu-open');
                    document.body.style.overflow = '';
                }
            });
        });

        // Close menu when clicking outside (click on overlay)
        document.addEventListener('click', (e) => {
            if (nav.classList.contains('active') && 
                !nav.contains(e.target) && 
                !menuBtn.contains(e.target)) {
                menuBtn.setAttribute('aria-expanded', 'false');
                nav.classList.remove('active');
                document.body.classList.remove('menu-open');
                document.body.style.overflow = '';
            }
        });

        // Close menu on window resize if switching to desktop
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                menuBtn.setAttribute('aria-expanded', 'false');
                nav.classList.remove('active');
                document.body.classList.remove('menu-open');
                document.body.style.overflow = '';
            }
        });
    }

    // Header shrink on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        if (topbar) {
            if (currentScroll > 20) {
                topbar.classList.add('scrolled');
            } else {
                topbar.classList.remove('scrolled');
            }
        }
        
        lastScroll = currentScroll;
    });

    // Scrollspy for active navigation links
    const sections = document.querySelectorAll('section[id]');
    
    if (sections.length > 0 && navLinks.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '-100px 0px -50%',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    
                    // Remove active class from all nav links
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });

                    // Special case for home section
                    if (id === 'home' && window.scrollY < 100) {
                        navLinks.forEach(link => {
                            if (link.getAttribute('href') === '#home') {
                                link.classList.add('active');
                            } else {
                                link.classList.remove('active');
                            }
                        });
                    }
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            observer.observe(section);
        });

        // Handle scroll to top for home section
        window.addEventListener('scroll', () => {
            if (window.scrollY < 100) {
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === '#home') {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }

    // Enhanced smooth scroll with offset
    function smoothScrollTo(target) {
        const element = document.querySelector(target);
        if (element) {
            const headerHeight = topbar ? topbar.offsetHeight : 80;
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - headerHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }

    // Apply smooth scroll to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#topbar') return;
            
            e.preventDefault();
            smoothScrollTo(href);
        });
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    initModal();
    initProductUrl();
    initHotDealsCarousel();
    initTopNavigation();
});

// Hot Deals Carousel
function initHotDealsCarousel() {
    const sliderTrack = document.getElementById('hotDealsTrack');
    const sliderViewport = document.querySelector('.slider-viewport');
    const dotsContainer = document.getElementById('hotDealsDots');
    const prevBtn = document.getElementById('hotDealsPrev');
    const nextBtn = document.getElementById('hotDealsNext');

    if (!sliderTrack || !sliderViewport) return;

    let currentSlide = 0;
    const totalSlides = 5; // Original slides (we have 6 with duplicate for loop)
    const autoplayInterval = 6000; // 6 seconds (slower for easier viewing)
    let autoplayTimer = null;
    let isPaused = false;

    // Swipe gesture variables
    let touchStartX = 0;
    let touchEndX = 0;
    let isDragging = false;

    // Build dot indicators
    if (dotsContainer) {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
            dot.addEventListener('click', () => {
                goToSlide(i);
                updateDots();
                stopAutoplay();
                startAutoplay();
            });
            dotsContainer.appendChild(dot);
        }
    }

    function updateDots() {
        if (!dotsContainer) return;
        const dots = dotsContainer.querySelectorAll('.slider-dot');
        const displayIndex = currentSlide >= totalSlides ? 0 : currentSlide;
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === displayIndex);
        });
    }

    // Function to move to a specific slide
    function goToSlide(index) {
        currentSlide = index;
        const translateX = -currentSlide * 100;
        sliderTrack.style.transform = `translateX(${translateX}%)`;
        updateDots();
    }

    // Function to move to previous slide
    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            goToSlide(currentSlide);
        } else {
            // Jump to last slide (visual loop)
            currentSlide = totalSlides - 1;
            goToSlide(currentSlide);
        }
    }

    // Function to move to next slide
    function nextSlide() {
        currentSlide++;
        
        // If we're about to go past the last real slide, move to duplicate first
        if (currentSlide === totalSlides) {
            // Smoothly transition to duplicate slide (index 5)
            goToSlide(currentSlide);
            
            // After transition completes, instantly jump back to first slide
            setTimeout(() => {
                sliderTrack.style.transition = 'none';
                currentSlide = 0;
                goToSlide(0);
                updateDots();

                // Force reflow
                void sliderTrack.offsetWidth;

                // Re-enable transition
                sliderTrack.style.transition = 'transform 1s ease-in-out';
            }, 1000); // Match transition duration
            return;
        }

        // Normal slide transition
        goToSlide(currentSlide);
    }

    // Wire prev/next buttons
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); stopAutoplay(); startAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); stopAutoplay(); startAutoplay(); });

    // Function to start autoplay
    function startAutoplay() {
        if (autoplayTimer) clearInterval(autoplayTimer);
        if (isPaused) return;
        
        autoplayTimer = setInterval(() => {
            nextSlide();
        }, autoplayInterval);
    }

    // Function to stop autoplay
    function stopAutoplay() {
        if (autoplayTimer) {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
        }
    }

    // Pause on hover (desktop only)
    sliderViewport.addEventListener('mouseenter', () => {
        if (window.innerWidth >= 769) { // Desktop only
            isPaused = true;
            stopAutoplay();
        }
    });

    sliderViewport.addEventListener('mouseleave', () => {
        if (window.innerWidth >= 769) { // Desktop only
            isPaused = false;
            startAutoplay();
        }
    });

    // Touch swipe handlers for mobile
    sliderViewport.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        isDragging = true;
        stopAutoplay();
    }, { passive: true });

    sliderViewport.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        touchEndX = e.touches[0].clientX;
    }, { passive: true });

    sliderViewport.addEventListener('touchend', () => {
        if (!isDragging) return;
        isDragging = false;

        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left - next slide
                nextSlide();
            } else {
                // Swiped right - previous slide
                if (currentSlide > 0) {
                    currentSlide--;
                    goToSlide(currentSlide);
                } else {
                    // If at first slide, allow going to last slide (visual loop)
                    currentSlide = totalSlides - 1;
                    goToSlide(currentSlide);
                }
            }
        }

        // Restart autoplay after swipe
        setTimeout(() => {
            isPaused = false;
            startAutoplay();
        }, 1000);
    }, { passive: true });

    // Initialize: start at slide 0 and begin autoplay
    goToSlide(0);
    startAutoplay();

    // Handle window resize to restart autoplay if needed
    window.addEventListener('resize', () => {
        // Reset pause state on resize
        isPaused = false;
        startAutoplay();
    });

    // Pause autoplay when tab is not visible
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopAutoplay();
        } else {
            isPaused = false;
            startAutoplay();
        }
    });
}

