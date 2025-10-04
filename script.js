// Neo Tokyo Cyberpunk Interface
class CyberpunkInterface {
    constructor() {
        this.matrixChars = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        this.init();
    }

    init() {
        this.createMatrixRain();
        this.initCyberBoxes();
        this.startSystemMonitoring();
        this.addCursorTrail();
        this.addTypingEffects();
        this.addGlitchEffects();
    }

    // Matrix Digital Rain Effect
    createMatrixRain() {
        const matrix = document.getElementById('matrix');
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.zIndex = '1';
        canvas.style.pointerEvents = 'none';
        
        matrix.appendChild(canvas);

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);

        const drawMatrix = () => {
            ctx.fillStyle = 'rgba(10, 10, 15, 0.04)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#00ff41';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = this.matrixChars[Math.floor(Math.random() * this.matrixChars.length)];
                ctx.fillStyle = `rgba(0, 255, 65, ${Math.random() * 0.8 + 0.2})`;
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };

        setInterval(drawMatrix, 35);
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
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '3px';
            particle.style.height = '3px';
            particle.style.background = '#00ffff';
            particle.style.borderRadius = '50%';
            particle.style.boxShadow = '0 0 10px #00ffff';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '10';
            
            box.appendChild(particle);

            // Animate particle
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${(Math.random() - 0.5) * 100}px, ${(Math.random() - 0.5) * 100}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1000,
                easing: 'ease-out'
            }).onfinish = () => particle.remove();
        }
    }

    // System Monitoring with Dynamic Stats
    startSystemMonitoring() {
        const cpuElement = document.getElementById('cpu');
        const memElement = document.getElementById('mem');
        
        if (!cpuElement || !memElement) return;

        setInterval(() => {
            // Simulate dynamic system stats
            const cpu = Math.floor(Math.random() * 40) + 60; // 60-100%
            const mem = (Math.random() * 2 + 1.5).toFixed(1); // 1.5-3.5GB
            
            cpuElement.textContent = cpu + '%';
            memElement.textContent = mem + 'GB';

            // Color coding based on values
            cpuElement.style.color = cpu > 85 ? '#ff0080' : cpu > 75 ? '#ffff00' : '#00ff41';
            
        }, 2000);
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

    // Typing Animation for Data Values
    addTypingEffects() {
        const typingElements = document.querySelectorAll('.typing-text');
        
        typingElements.forEach((element, index) => {
            const text = element.textContent;
            element.textContent = '';
            
            setTimeout(() => {
                let i = 0;
                const typeWriter = () => {
                    if (i < text.length) {
                        element.textContent += text.charAt(i);
                        i++;
                        setTimeout(typeWriter, 50 + Math.random() * 50);
                    } else {
                        // Remove typing cursor after completing
                        element.style.borderRight = 'none';
                    }
                };
                typeWriter();
            }, (index + 1) * 1000);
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

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CyberpunkInterface();
    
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