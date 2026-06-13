// Web3Forms Configuration: Enter your Access Key below.
// Get your free key at https://web3forms.com
const WEB3FORMS_ACCESS_KEY = "9ae974e6-b3fe-4949-82ca-7d94d8fb66c7";

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // 2. Dark/Light Theme Switcher
    const themeToggleBtn = document.getElementById("theme-toggle");
    const htmlElement = document.documentElement;

    // Check saved theme or default to system preference
    const savedTheme = localStorage.getItem("portfolio-theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (savedTheme) {
        htmlElement.setAttribute("data-theme", savedTheme);
    } else {
        htmlElement.setAttribute("data-theme", systemPrefersDark ? "dark" : "light");
    }

    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = htmlElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        htmlElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("portfolio-theme", newTheme);

        // Redraw canvas colors if particles are active
        if (typeof initParticles === "function") {
            setCanvasParticleColor();
        }
    });

    // 3. Mobile Navigation Drawer
    const mobileToggle = document.getElementById("mobile-toggle");
    const navLinks = document.getElementById("nav-links");

    mobileToggle.addEventListener("click", () => {
        mobileToggle.classList.toggle("active");
        navLinks.classList.toggle("active");
        document.body.classList.toggle("nav-active");
    });

    // Close mobile nav when clicking links
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            mobileToggle.classList.remove("active");
            navLinks.classList.remove("active");
            document.body.classList.remove("nav-active");
        });
    });

    // 4. Hero Typewriter Effect
    const typewriterElement = document.getElementById("typewriter-text");
    const words = ["Java Full Stack Developer", "Software Engineer", "Problem Solver", "Spring Boot Specialist"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Typing speed
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at the end of the word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before starting new word
        }

        setTimeout(type, typingSpeed);
    }

    if (typewriterElement) {
        setTimeout(type, 1000);
    }

    // 5. Interactive Canvas Particles Background
    const canvas = document.getElementById("particles-canvas");
    let ctx = null;
    let particlesArray = [];
    let particleColor = "rgba(99, 102, 241, 0.15)";
    let lineColor = "rgba(99, 102, 241, 0.05)";

    if (canvas) {
        ctx = canvas.getContext("2d");
        resizeCanvas();

        window.addEventListener("resize", () => {
            resizeCanvas();
            initParticles();
        });

        function resizeCanvas() {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
        }

        function setCanvasParticleColor() {
            const currentTheme = htmlElement.getAttribute("data-theme");
            if (currentTheme === "dark") {
                particleColor = "rgba(99, 102, 241, 0.18)";
                lineColor = "rgba(99, 102, 241, 0.06)";
            } else {
                particleColor = "rgba(79, 70, 229, 0.1)";
                lineColor = "rgba(79, 70, 229, 0.04)";
            }
        }

        class Particle {
            constructor(x, y, directionX, directionY, size) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = particleColor;
                ctx.fill();
            }

            update() {
                // Keep inside canvas bounds
                if (this.x > canvas.width || this.x < 0) {
                    this.directionX = -this.directionX;
                }
                if (this.y > canvas.height || this.y < 0) {
                    this.directionY = -this.directionY;
                }

                this.x += this.directionX;
                this.y += this.directionY;

                this.draw();
            }
        }

        function initParticles() {
            particlesArray = [];
            let numberOfParticles = Math.min((canvas.width * canvas.height) / 9000, 70);

            for (let i = 0; i < numberOfParticles; i++) {
                let size = Math.random() * 3 + 1;
                let x = Math.random() * (canvas.width - size * 2) + size;
                let y = Math.random() * (canvas.height - size * 2) + size;
                let directionX = (Math.random() * 0.4) - 0.2;
                let directionY = (Math.random() * 0.4) - 0.2;

                particlesArray.push(new Particle(x, y, directionX, directionY, size));
            }
        }

        function connectParticles() {
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let distance = ((particlesArray[a].x - particlesArray[b].x) ** 2) +
                        ((particlesArray[a].y - particlesArray[b].y) ** 2);

                    let connectDistance = 14000;
                    if (distance < connectDistance) {
                        let opacity = 1 - (distance / connectDistance);
                        ctx.strokeStyle = lineColor;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
            }
            connectParticles();
            requestAnimationFrame(animateParticles);
        }

        setCanvasParticleColor();
        initParticles();
        animateParticles();
    }

    // 6. Projects Filtering System
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Update active state in buttons
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute("data-category");

                if (filterValue === "all" || cardCategory === filterValue) {
                    card.style.display = "flex";
                    // Apply fade-in animation
                    card.style.opacity = "0";
                    setTimeout(() => {
                        card.style.transition = "opacity 0.4s ease";
                        card.style.opacity = "1";
                    }, 50);
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // 7. Contact Form Submission Logic (Web3Forms API Integration)
    const contactForm = document.getElementById("contact-form");
    const submitBtn = document.getElementById("submit-btn");
    const formStatus = document.getElementById("form-status");

    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            // Collect Form Details
            const name = document.getElementById("form-name").value.trim();
            const email = document.getElementById("form-email").value.trim();
            const subject = document.getElementById("form-subject").value.trim();
            const message = document.getElementById("form-message").value.trim();

            // Reset state
            formStatus.classList.add("hidden");

            // Check if Access Key is configured
            if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
                formStatus.className = "form-status-container error";
                formStatus.innerHTML = `<i data-lucide="alert-circle" style="display:inline-block; vertical-align:middle; width:16px; height:16px; margin-right:8px;"></i> <strong>Setup Required:</strong> Please configure your Web3Forms Access Key at the top of <code>script.js</code>. Get a free key at <a href="https://web3forms.com" target="_blank" style="color:inherit; text-decoration:underline;">web3forms.com</a>.`;
                formStatus.classList.remove("hidden");
                if (typeof lucide !== "undefined") {
                    lucide.createIcons();
                }
                return;
            }

            // Set loading state
            submitBtn.disabled = true;
            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.innerHTML = `Sending... <span class="spinner"></span>`;

            try {
                // Submit data to Web3Forms API
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        access_key: WEB3FORMS_ACCESS_KEY,
                        name: name,
                        email: email,
                        subject: subject,
                        message: message,
                        from_name: "Portfolio Contact Form"
                    })
                });

                const result = await response.json();

                if (response.ok && result.success) {
                    // Success State
                    formStatus.className = "form-status-container success";
                    formStatus.innerHTML = `<i data-lucide="check-circle" style="display:inline-block; vertical-align:middle; width:16px; height:16px; margin-right:8px;"></i> Message sent successfully! Thank you, ${name}. I will get back to you shortly.`;

                    // Reset Form
                    contactForm.reset();
                } else {
                    // API returned error
                    formStatus.className = "form-status-container error";
                    formStatus.innerHTML = `<i data-lucide="alert-circle" style="display:inline-block; vertical-align:middle; width:16px; height:16px; margin-right:8px;"></i> Failed to send: ${result.message || "Something went wrong."}`;
                }
            } catch (error) {
                // Network or connection error
                formStatus.className = "form-status-container error";
                formStatus.innerHTML = `<i data-lucide="alert-circle" style="display:inline-block; vertical-align:middle; width:16px; height:16px; margin-right:8px;"></i> Network error. Please check your connection and try again.`;
                console.error("Form submission error:", error);
            } finally {
                // Show status
                formStatus.classList.remove("hidden");

                // Reinitialize status icons
                if (typeof lucide !== "undefined") {
                    lucide.createIcons();
                }

                // Reset button status
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;

                // Hide status message after 8 seconds
                setTimeout(() => {
                    formStatus.classList.add("hidden");
                }, 8000);
            }
        });
    }

    // 8. Scroll-triggered Reveal Animations (Intersection Observer)
    const scrollRevealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    // Add dynamic scroll classes to sections for animated entry
    const sectionsToReveal = document.querySelectorAll("section, .timeline-item, .project-card, .skill-category-card");

    sectionsToReveal.forEach(section => {
        section.classList.add("scroll-reveal");
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("scroll-active");
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, scrollRevealOptions);

    sectionsToReveal.forEach(element => {
        revealObserver.observe(element);
    });
});
