/* ==========================================================================
   SANJAY S PORTFOLIO - CORE APPLICATION SCRIPT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // Initialize Lucide Icons
    lucide.createIcons();
    
    // ---------------------------------------------------------
    // 1. PRELOADER LOADING BAR SYSTEM
    // ---------------------------------------------------------
    const preloader = document.getElementById("preloader");
    const progressFill = document.getElementById("preloader-progress");
    const percentText = document.getElementById("preloader-percent");
    
    let currentProgress = 0;
    
    const incrementProgress = () => {
        currentProgress += Math.floor(Math.random() * 8) + 2; // Random increase
        
        if (currentProgress > 100) {
            currentProgress = 100;
        }
        
        progressFill.style.width = `${currentProgress}%`;
        percentText.textContent = `${currentProgress}%`;
        
        if (currentProgress < 100) {
            setTimeout(incrementProgress, 50);
        } else {
            setTimeout(fadePreloader, 600);
        }
    };
    
    const fadePreloader = () => {
        preloader.classList.add("fade-out");
        
        // Trigger Hero Entrances with GSAP once preloader is gone
        triggerHeroAnimations();
    };
    
    // Start Preloader Counter
    incrementProgress();
    
    // ---------------------------------------------------------
    // 2. GSAP HERO ENTRANCE ANIMATIONS
    // ---------------------------------------------------------
    const triggerHeroAnimations = () => {
        // Register ScrollTrigger Plugin
        gsap.registerPlugin(ScrollTrigger);
        
        // Hero Content Entrance
        gsap.to(".hero-content", {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            delay: 0.2
        });
        
        // Hero Illustration Entrance
        gsap.to(".hero-illustration", {
            opacity: 1,
            scale: 1,
            duration: 1.4,
            ease: "elastic.out(1, 0.75)",
            delay: 0.4
        });
        
        // Navigation Bar Fade In
        gsap.to(".main-header", {
            opacity: 1,
            y: 0,
            duration: 1.0,
            ease: "power2.out",
            delay: 0.1
        });
        
        // Initialize Scroll reveals
        initScrollReveals();
    };
    
    // ---------------------------------------------------------
    // 3. GSAP SCROLL-TRIGGER REVEALS
    // ---------------------------------------------------------
    const initScrollReveals = () => {
        // About Section Text Slide
        gsap.from(".about-text-content", {
            scrollTrigger: {
                trigger: ".about-section",
                start: "top 80%",
                toggleActions: "play none none none"
            },
            opacity: 0,
            x: -40,
            duration: 1,
            ease: "power2.out"
        });
        
        // About Section Cards Slide
        gsap.from(".about-cards-container", {
            scrollTrigger: {
                trigger: ".about-section",
                start: "top 80%",
                toggleActions: "play none none none"
            },
            opacity: 0,
            x: 40,
            duration: 1,
            ease: "power2.out"
        });
        
        // Skill cards staggered entry
        gsap.from(".skill-category-card", {
            scrollTrigger: {
                trigger: ".skills-section",
                start: "top 80%"
            },
            opacity: 0,
            y: 30,
            stagger: 0.2,
            duration: 0.8,
            ease: "power2.out"
        });
        
        // Timeline Item entry and connecting line triggers
        const timelineItems = document.querySelectorAll(".timeline-item");
        timelineItems.forEach((item, index) => {
            gsap.to(item, {
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power2.out"
            });
        });
        
        // Project Cards entrance
        gsap.from(".project-card", {
            scrollTrigger: {
                trigger: ".projects-section",
                start: "top 80%"
            },
            opacity: 0,
            y: 30,
            stagger: 0.15,
            duration: 0.8,
            ease: "power2.out"
        });
        
        // Certification Cards entrance
        gsap.from(".cert-card", {
            scrollTrigger: {
                trigger: ".cert-section",
                start: "top 85%"
            },
            opacity: 0,
            y: 30,
            stagger: 0.15,
            duration: 0.8,
            ease: "power2.out"
        });
        
        // Splitted columns entrance
        gsap.from(".split-col", {
            scrollTrigger: {
                trigger: ".activities-section",
                start: "top 90%"
            },
            opacity: 0,
            y: 30,
            stagger: 0.15,
            duration: 0.8,
            ease: "power2.out"
        });
        
        // Contact Channels reveal
        gsap.from(".contact-channels", {
            scrollTrigger: {
                trigger: ".contact-section",
                start: "top 80%"
            },
            opacity: 0,
            x: -30,
            duration: 0.8,
            ease: "power2.out"
        });

        // Contact Form reveal
        gsap.from(".contact-form-card", {
            scrollTrigger: {
                trigger: ".contact-section",
                start: "top 80%"
            },
            opacity: 0,
            x: 30,
            duration: 0.8,
            ease: "power2.out"
        });
    };
    
    // ---------------------------------------------------------
    // 4. INTERACTIVE CANVAS NEURAL NETWORK PARTICLES
    // ---------------------------------------------------------
    const canvas = document.getElementById("neural-canvas");
    const ctx = canvas.getContext("2d");
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    const particles = [];
    const maxParticles = width < 768 ? 40 : 100;
    const connectionDistance = 110;
    
    const mouse = {
        x: null,
        y: null,
        radius: 180
    };
    
    window.addEventListener("mousemove", (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });
    
    window.addEventListener("mouseout", () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = (Math.random() - 0.5) * 0.6;
            this.size = Math.random() * 2.5 + 1;
            this.baseColor = Math.random() > 0.5 ? "rgba(100, 255, 218, " : "rgba(99, 102, 241, ";
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.baseColor + "0.6)";
            ctx.fill();
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Boundary checks
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
            
            // Mouse Interaction (Push particles away slightly)
            if (mouse.x != null && mouse.y != null) {
                let dx = this.x - mouse.x;
                let dy = this.y - mouse.y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    let force = (mouse.radius - dist) / mouse.radius;
                    let angle = Math.atan2(dy, dx);
                    this.x += Math.cos(angle) * force * 1.5;
                    this.y += Math.sin(angle) * force * 1.5;
                }
            }
        }
    }
    
    // Instantiate particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }
    
    const animateParticles = () => {
        ctx.clearRect(0, 0, width, height);
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            // Line connections logic
            for (let j = i + 1; j < particles.length; j++) {
                let dx = particles[i].x - particles[j].x;
                let dy = particles[i].y - particles[j].y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < connectionDistance) {
                    let opacity = (1 - dist / connectionDistance) * 0.18;
                    ctx.strokeStyle = `rgba(100, 255, 218, ${opacity})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
            
            // Connection to Mouse
            if (mouse.x != null && mouse.y != null) {
                let dx = particles[i].x - mouse.x;
                let dy = particles[i].y - mouse.y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < mouse.radius) {
                    let opacity = (1 - dist / mouse.radius) * 0.25;
                    ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animateParticles);
    };
    
    // Start particle system
    animateParticles();
    
    // ---------------------------------------------------------
    // 5. ANIMATED TYPING SUB-ROLES
    // ---------------------------------------------------------
    const roles = [
        "AI & Data Science Student",
        "Machine Learning Enthusiast",
        "IoT & ESP32 Innovator",
        "Problem Solver & Team Leader"
    ];
    
    const typingSpan = document.getElementById("typing-text");
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    const typeRole = () => {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deletes faster
        } else {
            typingSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Standard typing velocity
        }
        
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end of role
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Brief delay before next role
        }
        
        setTimeout(typeRole, typingSpeed);
    };
    
    // Start typing loop
    setTimeout(typeRole, 1500);
    
    // ---------------------------------------------------------
    // 6. SCROLL DETECTOR (HEADER SCROLLED & BACK TO TOP)
    // ---------------------------------------------------------
    const header = document.querySelector(".main-header");
    const backToTopBtn = document.getElementById("back-to-top");
    const scrollProgress = document.getElementById("scroll-progress");
    
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Scroll Progress percent bar
        const scrollPct = (scrollTop / documentHeight) * 100;
        scrollProgress.style.width = `${scrollPct}%`;
        
        // Sticky Header shrink
        if (scrollTop > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
        
        // Back to top appearance
        if (scrollTop > 400) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
        
        // Active Link highlighting
        highlightNavLinks();
    });
    
    // Back to top action
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
    
    // Highlighting navbar links based on section in view
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");
    
    const highlightNavLinks = () => {
        let currentSectionId = "";
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    };
    
    // ---------------------------------------------------------
    // 7. MOBILE HAMBURGER TOGGLE MENU
    // ---------------------------------------------------------
    const mobileToggle = document.querySelector(".mobile-toggle");
    const navMenu = document.querySelector(".nav-menu");
    
    mobileToggle.addEventListener("click", () => {
        document.body.classList.toggle("mobile-open");
        navMenu.classList.toggle("active");
    });
    
    // Close nav menu when clicking any nav links
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            document.body.classList.remove("mobile-open");
            navMenu.classList.remove("active");
        });
    });
    
    // ---------------------------------------------------------
    // 8. PROJECTS FILTERING LOGIC
    // ---------------------------------------------------------
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll("[data-category]");
    
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Adjust active filter class
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            
            const selectedFilter = button.getAttribute("data-filter");
            
            // Motion Animation on reveal/hiding
            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                
                if (selectedFilter === "all" || category === selectedFilter) {
                    card.classList.remove("hidden");
                    // Dynamic smooth transition back
                    gsap.fromTo(card, 
                        { opacity: 0, scale: 0.95 },
                        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
                    );
                } else {
                    card.classList.add("hidden");
                }
            });
            
            // Trigger ScrollTrigger refresh since height changes
            ScrollTrigger.refresh();
        });
    });
    
    // ---------------------------------------------------------
    // 9. PROFESSIONAL CONTACT FORM ACTION
    // ---------------------------------------------------------
    const contactForm = document.getElementById("contact-form");
    const toast = document.getElementById("toast");
    
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Grab values
        const name = document.getElementById("form-name").value.trim();
        const email = document.getElementById("form-email").value.trim();
        const subject = document.getElementById("form-subject").value.trim();
        const message = document.getElementById("form-message").value.trim();
        
        if (!name || !email || !subject || !message) {
            return;
        }
        
        // Show mock submission feedback
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Transmitting Data...</span> <i class="toast-spin" data-lucide="loader"></i>`;
        lucide.createIcons(); // Instantiates loading spinner
        
        // Mock API Network Latency
        setTimeout(() => {
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
            lucide.createIcons();
            
            // Clear inputs
            contactForm.reset();
            
            // Display visual success toast
            showToast();
            
            // Save to LocalStorage just for mock data retention
            const submissions = JSON.parse(localStorage.getItem("portfolio_messages") || "[]");
            submissions.push({ name, email, subject, message, date: new Date().toISOString() });
            localStorage.setItem("portfolio_messages", JSON.stringify(submissions));
            
        }, 1800);
    });
    
    const showToast = () => {
        toast.classList.add("active");
        
        setTimeout(() => {
            toast.classList.remove("active");
        }, 4000);
    };
    
    // Fill in footer year dynamically
    document.getElementById("current-year").textContent = new Date().getFullYear();
});
