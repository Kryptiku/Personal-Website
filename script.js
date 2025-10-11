// Neo Tokyo Cyberpunk Interface
class CyberpunkInterface {
    constructor() {
        this.matrixChars = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        this.init();
    }

    init() {
        this.initCyberBoxes();
        this.startSystemMonitoring();
        this.addCursorTrail();
        this.addTypingEffects();
        this.addGlitchEffects();
    }

    // Initialize Cyber Boxes with Advanced Effects
    initCyberBoxes() {
        const boxes = document.querySelectorAll('.cyber-box');
        
        // Initialize VanillaTilt if available
        if (typeof VanillaTilt !== 'undefined') {
            VanillaTilt.init(boxes, {
                max: 15,
                speed: 400,
                glare: true,
                'max-glare': 0.3,
                perspective: 1000,
                scale: 1.05
            });
        }

        boxes.forEach((box, index) => {
            // Initial fade-in animation
            box.style.opacity = '0';
            box.style.animation = `fadeIn 0.8s ease ${index * 0.3}s forwards`;

            // Advanced hover effects
            box.addEventListener('mouseenter', () => {
                this.activateBox(box);
            });

            box.addEventListener('mouseleave', () => {
                this.deactivateBox(box);
            });

            // Random glitch effects
            this.addRandomGlitch(box);
        });
    }

    activateBox(box) {
        const dataStream = box.querySelector('.data-stream');
        const particles = box.querySelector('.particles');
        
        if (dataStream) {
            dataStream.style.background = `linear-gradient(0deg, transparent 0%, #ff0080 50%, transparent 100%)`;
        }

        // Add more particles on hover
        this.createHoverParticles(box);
    }

    deactivateBox(box) {
        const dataStream = box.querySelector('.data-stream');
        
        if (dataStream) {
            dataStream.style.background = `linear-gradient(0deg, transparent 0%, #00ffff 50%, transparent 100%)`;
        }
    }

    createHoverParticles(box) {
        this.createTotemBurstEffect(box);
    }

    // Totem of Undying-style particle burst
    createTotemBurstEffect(box) {
        const rect = box.getBoundingClientRect();
        const centerX = box.offsetWidth / 2;
        const centerY = box.offsetHeight / 2;
        
        // Create burst particles (like totem explosion)
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.className = 'totem-particle';
            
            // Random direction for burst
            const angle = (i / 12) * Math.PI * 2;
            const distance = 60 + Math.random() * 40;
            const dx = Math.cos(angle) * distance;
            const dy = Math.sin(angle) * distance;
            
            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            particle.style.setProperty('--dx', dx + 'px');
            particle.style.setProperty('--dy', dy + 'px');
            
            box.appendChild(particle);
            
            // Remove after animation
            setTimeout(() => particle.remove(), 1200);
        }
        
        // Create floating particles (like totem secondary effect)
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const floater = document.createElement('div');
                floater.className = 'totem-particle floating';
                
                const startX = centerX + (Math.random() - 0.5) * 100;
                const startY = centerY + (Math.random() - 0.5) * 100;
                const endX = (Math.random() - 0.5) * 120;
                const endY = -60 - Math.random() * 40;
                
                floater.style.left = startX + 'px';
                floater.style.top = startY + 'px';
                floater.style.setProperty('--fx', endX + 'px');
                floater.style.setProperty('--fy', endY + 'px');
                
                box.appendChild(floater);
                
                setTimeout(() => floater.remove(), 2000);
            }, i * 100);
        }
    }

    // Cursor Trail Effect
    addCursorTrail() {
        const trail = [];
        const trailLength = 10;

        document.addEventListener('mousemove', (e) => {
            trail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
            
            if (trail.length > trailLength) {
                trail.shift();
            }

            // Remove old trail elements
            document.querySelectorAll('.cursor-trail').forEach(el => el.remove());

            // Create new trail
            trail.forEach((point, index) => {
                const trailElement = document.createElement('div');
                trailElement.className = 'cursor-trail';
                trailElement.style.position = 'fixed';
                trailElement.style.left = point.x + 'px';
                trailElement.style.top = point.y + 'px';
                trailElement.style.width = '4px';
                trailElement.style.height = '4px';
                trailElement.style.background = '#00ffff';
                trailElement.style.borderRadius = '50%';
                trailElement.style.pointerEvents = 'none';
                trailElement.style.zIndex = '1000';
                trailElement.style.opacity = (index / trailLength) * 0.8;
                trailElement.style.boxShadow = '0 0 10px #00ffff';
                trailElement.style.transform = `scale(${index / trailLength})`;
                
                document.body.appendChild(trailElement);
                
                // Auto-remove after animation
                setTimeout(() => trailElement.remove(), 200);
            });
        });
    }

    // Typing Animation for "I'm a" Section with Typewriter Effect
    addTypingEffects() {
        const typingElements = document.querySelectorAll('.typing-text span');
        const words = ["Vibe Coder", "Gamer", "Developer", "Pirater", "Modder"];
        let wordIndex = 0;

        if (typingElements.length === 0) {
            console.error('No elements found for typing effect.');
            return;
        }

        console.log('Typing effect initialized for elements:', typingElements);

        typingElements.forEach((element) => {
            const cursor = document.createElement('span');
            cursor.className = 'cursor';
            cursor.textContent = '|';
            element.parentNode.appendChild(cursor);

            const typeWord = (word) => {
                let charIndex = 0;
                element.textContent = '';

                const typeChar = () => {
                    if (charIndex < word.length) {
                        element.textContent += word.charAt(charIndex);
                        charIndex++;
                        setTimeout(typeChar, 100); // Type next character every 100ms
                    } else {
                        setTimeout(() => {
                            wordIndex = (wordIndex + 1) % words.length;
                            typeWord(words[wordIndex]);
                        }, 2000); // Pause for 2 seconds before typing the next word
                    }
                };

                typeChar();
            };

            typeWord(words[wordIndex]);

            setInterval(() => {
                cursor.style.visibility = cursor.style.visibility === 'hidden' ? 'visible' : 'hidden';
            }, 500); // Blink cursor every 500ms
        });
    }

    // Random Glitch Effects
    addRandomGlitch(box) {
        setInterval(() => {
            if (Math.random() < 0.05) { // 5% chance every interval
                box.style.transform += ` translateX(${Math.random() * 4 - 2}px)`;
                box.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
                
                setTimeout(() => {
                    box.style.transform = box.style.transform.replace(/translateX\([^)]*\)/g, '');
                    box.style.filter = 'none';
                }, 100);
            }
        }, 3000);
    }

    addGlitchEffects() {
        const glitchTexts = document.querySelectorAll('.glitch-text');
        
        glitchTexts.forEach(text => {
            setInterval(() => {
                if (Math.random() < 0.1) {
                    text.style.animation = 'none';
                    text.offsetHeight; // Trigger reflow
                    text.style.animation = 'glitch 0.3s ease-in-out';
                }
            }, 2000);
        });
    }

    // Audio feedback (optional - can be enabled)
    playSound(type) {
        // Could add Web Audio API sounds here
        // For now, we'll use visual feedback only
    }
}

// Navigation click handlers
function setupNavigation() {
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Hide all sections
            sections.forEach(section => section.style.display = 'none');

            // Show the clicked section
            sections[index].style.display = 'flex';

            // Update navigation highlight
            updateActiveNav(index);
        });
    });

    // Show only the first section on load
    sections.forEach((section, idx) => {
        section.style.display = idx === 0 ? 'flex' : 'none';
    });
}

// Update active navigation link
function updateActiveNav(sectionIndex) {
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach((link, index) => {
        if (index === sectionIndex) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Update active navigation link
function updateActiveNav(sectionIndex) {
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach((link, index) => {
        if (index === sectionIndex) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Detect the current section in view and update navigation
function setupSectionObserver() {
    const sections = document.querySelectorAll('.section');
    const options = {
        root: null, // Use the viewport as the root
        threshold: 0.5 // Trigger when 50% of the section is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            console.log(`Observing section: ${entry.target.id}, isIntersecting: ${entry.isIntersecting}`); // Debugging log
            if (entry.isIntersecting) {
                const sectionIndex = Array.from(sections).indexOf(entry.target);
                console.log(`Section in view: ${entry.target.id}, Index: ${sectionIndex}`); // Debugging log
                updateActiveNav(sectionIndex);
            }
        });
    }, options);

    sections.forEach((section) => {
        console.log(`Setting up observer for section: ${section.id}`); // Debugging log
        observer.observe(section);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CyberpunkInterface();
    setupNavigation(); // Setup navigation click handlers
    setupSectionObserver(); // Observe sections for navigation highlighting

    // Add some additional easter eggs
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A

    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.keyCode);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }

        if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
            // Easter egg activated!
            document.body.style.filter = 'hue-rotate(180deg)';
            setTimeout(() => {
                document.body.style.filter = 'none';
            }, 5000);
        }
    });
});