
document.addEventListener("DOMContentLoaded", () => {
    // 1. Intersection Observer for Fade-in/Slide-up elements
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(
        '.fade-in-up, .slide-up, .fade-in-shadow, .slow-zoom, .reveal-text, .fade-in-seq, .fade-in-slow'
    );

    // Add staggered delays for sequential items
    document.querySelectorAll('.fade-in-seq').forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.2}s`;
    });

    animatedElements.forEach(el => observer.observe(el));


    // 2. Parallax Effect (Simple JS based)
    const parallaxImages = document.querySelectorAll('.parallax-img');
    const heroSection = document.querySelector('.hero-section');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Hero Image Parallax (slower scroll)
        parallaxImages.forEach(img => {
            img.style.transform = `translateY(${scrollY * 0.1}px)`;
        });

        // Narrative Overlay Fading/Text Fix could go here
    });


    // --- Testimonial Carousel Logic ---
    const testimonials = [
        {
            quote: "“The tambour cabinet quietly changed how I start and end my day. Opening it feels intentional — almost like a pause before moving on.”",
            name: "Ananya Mehta",
            role: "Interior Stylist, Mumbai",
            index: 0
        },
        {
            quote: "“What stood out wasn’t just the craftsmanship, but how naturally it fit into my space. It doesn’t demand attention — it earns it.”",
            name: "Rohan Iyer",
            role: "Architect",
            index: 1
        },
        {
            quote: "“There’s a sense of calm built into the object itself. The movement, the sound — or the lack of it — feels considered.”",
            name: "Claire Thompson",
            role: "Design Writer",
            index: 2
        },
        {
            quote: "“It’s rare for furniture to feel this personal. The cabinet became part of my routine without me noticing when it happened.”",
            name: "Arjun Patel",
            role: "Product Designer",
            index: 3
        },
        {
            quote: "“Living with it made me realize how much noise most objects add to our lives. This one does the opposite.”",
            name: "Sofia Almeida",
            role: "Creative Consultant",
            index: 4
        }
    ];

    let currentIndex = 0; // The center active index on initial load
    const totalItems = testimonials.length;
    const portraits = document.querySelectorAll('.portrait');
    const quoteText = document.querySelector('.testimonial-quote');
    const authorName = document.querySelector('.author-name');
    const authorRole = document.querySelector('.author-role');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const textArea = document.querySelector('.testimonial-text-area');

    // Safety check if elements exist (e.g. if partial load)
    if (portraits.length > 0 && quoteText) {

        function updateCarousel(newIndex, direction = 'next') {
            currentIndex = (newIndex + totalItems) % totalItems;

            // 1. Animate Portraits position
            portraits.forEach((portrait, i) => {
                // Calculate distance from current index in circular loop
                let offset = (i - currentIndex + totalItems) % totalItems;
                if (offset > totalItems / 2) offset -= totalItems; // normalize to -2, -1, 0, 1, 2

                // Apply styles based on offset
                portrait.classList.remove('active');

                let xPos = offset * 120; // 120px spacing
                let scale = 0.8;
                let opacity = 0.5;
                let zIndex = 1;

                if (offset === 0) {
                    // Center item
                    xPos = 0;
                    scale = 2.0; // Fixed: Set scale to 2.0 directly in JS to match user request
                    opacity = 1;
                    zIndex = 10;
                    portrait.classList.add('active');
                } else if (Math.abs(offset) > 2) {
                    // Far items - fade out or loop back visually
                    opacity = 0;
                }

                portrait.style.transform = `translateX(${xPos}px) scale(${scale})`;
                portrait.style.opacity = opacity;
                portrait.style.zIndex = zIndex;

                // Handle clicking non-active items
                portrait.onclick = () => {
                    if (offset !== 0) {
                        stopAutoSlide();
                        updateCarousel(currentIndex + offset, offset > 0 ? 'next' : 'prev');
                        startAutoSlide();
                    }
                };
            });

            // 2. Animate Text Update
            if (textArea) {
                textArea.classList.add('fading');
                setTimeout(() => {
                    const data = testimonials[currentIndex];
                    quoteText.textContent = data.quote;
                    authorName.textContent = data.name;
                    authorRole.textContent = data.role;
                    textArea.classList.remove('fading');
                }, 800); // Wait for fade out and scale animation (0.8s)
            }
        }

        // Auto Scroll
        let slideInterval;
        const startAutoSlide = () => {
            slideInterval = setInterval(() => {
                updateCarousel(currentIndex + 1, 'next');
            }, 6000); // 6 seconds per user request 'slow'
        }
        const stopAutoSlide = () => clearInterval(slideInterval);

        // Initial Setup
        updateCarousel(0);
        startAutoSlide();

        // Event Listeners
        if (nextBtn) nextBtn.addEventListener('click', () => {
            stopAutoSlide();
            updateCarousel(currentIndex + 1, 'next');
            startAutoSlide();
        });

        if (prevBtn) prevBtn.addEventListener('click', () => {
            stopAutoSlide();
            updateCarousel(currentIndex - 1, 'prev');
            startAutoSlide();
        });
    }



    // --- Collapsible Materials Panels Logic ---
    const materialPanels = document.querySelectorAll('.material-panel');

    materialPanels.forEach(panel => {
        panel.addEventListener('click', () => {
            const isActive = panel.classList.contains('active');
            const panelContent = panel.querySelector('.panel-content');

            // 1. Collapse all panels
            materialPanels.forEach(p => {
                p.classList.remove('active');
                const content = p.querySelector('.panel-content');
                if (content) content.style.height = null; // Resets to CSS height: 0
            });

            // 2. Expand clicked panel if it wasn't active
            if (!isActive) {
                panel.classList.add('active');
                // Set explicit height for transition
                panelContent.style.height = panelContent.scrollHeight + "px";
            }
        });
    });

    // Optional: Recalculate height on window resize if active
    window.addEventListener('resize', () => {
        const activePanel = document.querySelector('.material-panel.active');
        if (activePanel) {
            const content = activePanel.querySelector('.panel-content');
            content.style.height = 'auto'; // Reset to auto to get new height
            const newHeight = content.scrollHeight;
            content.style.height = newHeight + "px";
        }
    });

    // --- Cursor Glow Effect Logic ---
    const glow = document.getElementById('cursor-glow');
    if (glow && window.matchMedia("(min-width: 769px)").matches) {
        let mouseX = window.innerWidth / 2; // Start center
        let mouseY = window.innerHeight / 2;
        let glowX = mouseX;
        let glowY = mouseY;
        let isIdle = false;
        let idleTimer;
        let isHoveringInteractive = false;

        // Configuration
        const lerpFactor = 0.1; // "0.08–0.12" requested
        const idleDelay = 2000; // 2 seconds idle time

        // Update target positions
        const updateMousePosition = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            resetIdle();
        };

        const resetIdle = () => {
            if (isIdle) {
                isIdle = false;
                // Fade in if not hovering interactive and not idle
                if (!isHoveringInteractive) glow.style.opacity = '1';
            }
            clearTimeout(idleTimer);
            idleTimer = setTimeout(() => {
                isIdle = true;
                glow.style.opacity = '0.05'; // "Fade to near-zero"
            }, idleDelay);
        };

        // Tracking events (Desktop only)
        document.addEventListener('mousemove', (e) => {
            // Initial fade in on first movement
            if (glow.style.opacity === '0') glow.style.opacity = '1';
            updateMousePosition(e);
        });

        document.addEventListener('scroll', () => {
            resetIdle();
        });

        // Animation Loop
        const animateGlow = () => {
            // Linear Interpolation
            glowX += (mouseX - glowX) * lerpFactor;
            glowY += (mouseY - glowY) * lerpFactor;

            glow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;
            requestAnimationFrame(animateGlow);
        };
        animateGlow();

        // Interactive element handling
        const interactiveSelectors = 'a, button, input, textarea, select, .material-panel';
        document.querySelectorAll(interactiveSelectors).forEach(el => {
            el.addEventListener('mouseenter', () => {
                isHoveringInteractive = true;
                glow.style.opacity = '0.05'; // Fade out distinctively
            });
            el.addEventListener('mouseleave', () => {
                isHoveringInteractive = false;
                if (!isIdle) glow.style.opacity = '1';
            });
        });
    }
});
