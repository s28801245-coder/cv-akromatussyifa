// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Parallax effect for background elements
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const mountains = document.querySelectorAll('.mountain');
        const trees = document.querySelector('.trees');
        const animals = document.querySelectorAll('.animal');
        
        // Parallax for mountains
        mountains.forEach((mountain, index) => {
            const speed = (index + 1) * 0.2;
            mountain.style.transform = `translateY(${scrolled * speed}px)`;
        });
        
        // Parallax for trees
        if (trees) {
            trees.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
        
        // Parallax for animals
        animals.forEach((animal, index) => {
            const speed = (index + 1) * 0.15;
            const currentTransform = animal.style.transform || '';
            animal.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Smooth scroll for internal links (if any)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add click effect to hobby cards
    const hobbyCards = document.querySelectorAll('.hobby-card');
    hobbyCards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });

    // Add ripple effect to social icons
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add dynamic typing effect to name
    const nameElement = document.querySelector('.name');
    if (nameElement) {
        const originalText = nameElement.textContent;
        nameElement.textContent = '';
        let charIndex = 0;
        
        const typeWriter = () => {
            if (charIndex < originalText.length) {
                nameElement.textContent += originalText.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 500);
    }

    // Add floating particles effect
    function createParticle() {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: rgba(143, 188, 143, 0.3);
            border-radius: 50%;
            pointer-events: none;
            z-index: 0;
            left: ${Math.random() * 100}vw;
            top: 100vh;
            animation: floatUp ${15 + Math.random() * 10}s linear;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 25000);
    }

    // Create particles periodically
    setInterval(createParticle, 3000);

    // Add CSS animation for particles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) translateX(0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.5;
            }
            90% {
                opacity: 0.5;
            }
            100% {
                transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px) rotate(360deg);
                opacity: 0;
            }
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Add scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #2d5a27, #4a7c3f);
        z-index: 9999;
        transition: width 0.1s ease;
        box-shadow: 0 2px 10px rgba(45, 90, 39, 0.5);
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // Add mouse move effect for avatar
    const avatar = document.querySelector('.avatar');
    if (avatar) {
        document.addEventListener('mousemove', function(e) {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            const moveX = (mouseX - 0.5) * 20;
            const moveY = (mouseY - 0.5) * 20;
            
            avatar.style.transform = `translate(${moveX}px, ${moveY}px) scale(1)`;
        });
    }

    // Add click effect to skill tags
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('click', function() {
            this.style.background = 'linear-gradient(135deg, #2d5a27, #4a7c3f)';
            setTimeout(() => {
                this.style.background = '';
            }, 300);
        });
    });

    // Add dream items animation on hover
    const dreamItems = document.querySelectorAll('.dream-item');
    dreamItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.dream-icon');
            icon.style.animation = 'none';
            setTimeout(() => {
                icon.style.animation = '';
            }, 10);
        });
    });

    // Console welcome message
    console.log('%c🌲 Welcome to AKROMATUSSYIFA\'s CV! 🌲', 
        'color: #2d5a27; font-size: 20px; font-weight: bold; padding: 10px;');
    console.log('%c💚 Nature-inspired design with love 💚', 
        'color: #4a7c3f; font-size: 14px;');
    console.log('%c⚽ Hobbies: Bola Voli | Berenang | Adventure', 
        'color: #5a6c7d; font-size: 12px;');
    console.log('%c💼 Pekerjaan: Influencer', 
        'color: #5a6c7d; font-size: 12px;');
    console.log('%c⭐ Cita-cita: Sukses, Bermanfaat, dan Membahagiakan Orang Tua', 
        'color: #5a6c7d; font-size: 12px;');
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});