// Product Data Array
const products = [
    {
        id: 'P1',
        filename: 'sofa 1.png',
        title: 'Modern 7-Seater Comfort Set',
        hiddenDescription: 'Experience ultimate luxury with this spacious 7-seater sofa set. Perfect for large families or those who love hosting guests. Features premium fabric, deep cushions, and a modern design that elevates any living room. Available in multiple color options to match your home decor.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P1 (sofa 1.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P1 (sofa 1.png).'
    },
    {
        id: 'P2',
        filename: 'sofa 2.png',
        title: 'Elegant 5-Seater Premium Sofa',
        hiddenDescription: 'A sophisticated 5-seater sofa that combines elegance with comfort. Ideal for medium-sized living rooms, this piece features high-quality upholstery, plush cushions, and a timeless design. Transform your space into a welcoming haven for family and friends.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P2 (sofa 2.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P2 (sofa 2.png).'
    },
    {
        id: 'P3',
        filename: 'sofa 3.png',
        title: 'Contemporary 3-Seater Luxury Sofa',
        hiddenDescription: 'Perfect for modern homes, this 3-seater sofa offers premium comfort in a compact design. Features durable construction, soft cushions, and a sleek aesthetic. Great for apartments or smaller living spaces without compromising on style or comfort.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P3 (sofa 3.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P3 (sofa 3.png).'
    },
    {
        id: 'P4',
        filename: 'sofa 4.png',
        title: 'Classic 6-Seater Family Set',
        hiddenDescription: 'A beautiful 6-seater sofa set designed for families who value both style and functionality. With generous seating space, premium materials, and a classic design, this set becomes the centerpiece of your living room. Perfect for movie nights and family gatherings.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P4 (sofa 4.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P4 (sofa 4.png).'
    },
    {
        id: 'P5',
        filename: 'sofa 5.png',
        title: 'Stylish 4-Seater Modern Sofa',
        hiddenDescription: 'This 4-seater sofa brings modern sophistication to your home. Featuring clean lines, comfortable cushions, and premium finish, it\'s designed for those who appreciate contemporary elegance. Available in various colors to complement your interior design.',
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
        title: 'Comfortable 5-Seater Relaxation Set',
        hiddenDescription: 'Designed for ultimate relaxation, this 5-seater sofa set features extra-deep cushions and premium fabric. The ergonomic design supports your body perfectly, making it ideal for long evenings of relaxation. Transform your living room into a comfort zone.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P7 (sofa 7.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P7 (sofa 7.png).'
    },
    {
        id: 'P8',
        filename: 'sofa 8.png',
        title: 'Elegant 7-Seater Premium Collection',
        hiddenDescription: 'A stunning 7-seater sofa that combines luxury with practicality. This piece features exquisite craftsmanship, premium materials, and a design that never goes out of style. Perfect for creating a sophisticated living space that impresses guests and provides daily comfort.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P8 (sofa 8.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P8 (sofa 8.png).'
    },
    {
        id: 'P9',
        filename: 'sofa 9.png',
        title: 'Modern 4-Seater Compact Luxury',
        hiddenDescription: 'Perfect for modern apartments and smaller spaces, this 4-seater sofa doesn\'t compromise on luxury. Features contemporary design, premium comfort, and space-efficient dimensions. Ideal for young professionals and small families seeking style and functionality.',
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
        title: 'Luxury 9-Seater Grand Collection',
        hiddenDescription: 'The pinnacle of luxury and comfort, this expansive 9-seater sofa set is designed for the most spacious living rooms. With premium materials, exceptional craftsmanship, and generous seating, it\'s perfect for large families and those who love to entertain. Make a statement with this grand centerpiece.',
        whatsappMessageBuy: 'Hi Stano Flex Furniture, I\'m interested in Product P11 (sofa 11.png). Please share price, colors, size, and delivery details.',
        whatsappMessageMore: 'Hi, please share more images similar to Product P11 (sofa 11.png).'
    }
];

// WhatsApp base URL
const WHATSAPP_BASE = 'https://wa.me/254703124218';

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
        return `
            <div class="product-card" data-product-id="${product.id}" role="button" tabindex="0" aria-label="View details for ${product.title}">
                <img src="${imagePath}" alt="${product.title}" class="product-card-image" loading="lazy">
                <div class="product-card-label">Tap to view details</div>
            </div>
        `;
    }).join('');

    // Add click event listeners to product cards
    const productCards = galleryGrid.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const productId = card.getAttribute('data-product-id');
        const product = products.find(p => p.id === productId);
        
        if (product) {
            // Click handler
            card.addEventListener('click', () => openModal(product));
            
            // Keyboard handler for accessibility
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(product);
                }
            });
        }
    });
}

// Open product modal
function openModal(product) {
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;

    const imagePath = getImagePath(product.filename);
    const buyLink = createWhatsAppLink(product.whatsappMessageBuy);
    const moreLink = createWhatsAppLink(product.whatsappMessageMore);

    modalBody.innerHTML = `
        <img src="${imagePath}" alt="${product.title}" class="modal-image">
        <h2 class="modal-title" id="modalTitle">${product.title}</h2>
        <p class="modal-description">${product.hiddenDescription}</p>
        <div class="modal-ctas">
            <a href="${buyLink}" class="btn btn-primary" target="_blank" aria-label="WhatsApp to order ${product.title}">
                WhatsApp to Order This
            </a>
            <a href="${moreLink}" class="btn btn-secondary" target="_blank" aria-label="Request more photos like ${product.title}">
                Request More Photos Like This
            </a>
        </div>
    `;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    
    // Focus management for accessibility
    const closeButton = document.getElementById('modalClose');
    if (closeButton) {
        closeButton.focus();
    }

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
}

// Close product modal
function closeModal() {
    const modal = document.getElementById('productModal');
    if (!modal) return;

    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    
    // Restore body scroll
    document.body.style.overflow = '';

    // Return focus to the product card that opened the modal
    const activeCard = document.querySelector('.product-card:focus, .product-card[data-focused="true"]');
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

// Track which product card opened the modal (for focus management)
document.addEventListener('click', (e) => {
    const productCard = e.target.closest('.product-card');
    if (productCard) {
        productCard.setAttribute('data-focused', 'true');
    }
});

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    initModal();
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

