document.addEventListener('DOMContentLoaded', () => {
    // 1. Typewriter Effect
    const words = ["Web Developer", "UI/UX Designer", "Creative Thinker", "Problem Solver"];
    let i = 0;
    let timer;
    const typewriterElement = document.getElementById('typewriter');

    function typingEffect() {
        let word = words[i].split("");
        var loopTyping = function() {
            if (word.length > 0) {
                typewriterElement.innerHTML += word.shift();
            } else {
                setTimeout(deletingEffect, 2000); // Wait before deleting
                return false;
            }
            timer = setTimeout(loopTyping, 100); // Typing speed
        };
        loopTyping();
    }

    function deletingEffect() {
        let word = words[i].split("");
        var loopDeleting = function() {
            if (word.length > 0) {
                word.pop();
                typewriterElement.innerHTML = word.join("");
            } else {
                if (words.length > (i + 1)) {
                    i++;
                } else {
                    i = 0; // Loop back
                }
                typingEffect();
                return false;
            }
            timer = setTimeout(loopDeleting, 50); // Deleting speed
        };
        loopDeleting();
    }

    typingEffect(); // Start the effect

    // 2. Scroll Animations with Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Optional: Stop observing once shown
                // observer.unobserve(entry.target); 
            } else {
                // Remove this else block if you want the animation to happen only once
                entry.target.classList.remove('show');
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    // 3. Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        // Toggle Nav
        navLinks.classList.toggle('active');
        
        // Burger Animation
        hamburger.classList.toggle('toggle');
    });

    // Close mobile menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });

    // 4. Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 5. Resume Modal Logic
    const viewResumeBtn = document.getElementById('viewResumeBtn');
    const resumeModal = document.getElementById('resumeModal');
    const closeModal = document.querySelector('.close-modal');

    if (viewResumeBtn && resumeModal) {
        viewResumeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            resumeModal.classList.add('show-modal');
        });

        closeModal.addEventListener('click', () => {
            resumeModal.classList.remove('show-modal');
        });

        window.addEventListener('click', (e) => {
            if (e.target === resumeModal) {
                resumeModal.classList.remove('show-modal');
            }
        });
    }

    // 6. Profile Image Color Toggle (Touch/Click)
    const imageWrapper = document.querySelector('.image-wrapper');
    if (imageWrapper) {
        // Handle click/touch to toggle color
        imageWrapper.addEventListener('click', (e) => {
            e.stopPropagation();
            imageWrapper.classList.toggle('color-active');
        });

        // Click anywhere else to remove color (make it black again)
        document.addEventListener('click', (e) => {
            if (!imageWrapper.contains(e.target)) {
                imageWrapper.classList.remove('color-active');
            }
        });
    }

    // 7. Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');

    if (themeToggleBtn) {
        // Check saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            document.body.classList.add('light-mode');
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        }

        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLight = document.body.classList.contains('light-mode');
            
            if (isLight) {
                localStorage.setItem('theme', 'light');
                sunIcon.style.display = 'none';
                moonIcon.style.display = 'block';
            } else {
                localStorage.setItem('theme', 'dark');
                sunIcon.style.display = 'block';
                moonIcon.style.display = 'none';
            }
        });
    }

    // 8. Add Certificate Logic
    const addCertBtn = document.getElementById('add-cert-btn');
    const certUpload = document.getElementById('cert-upload');
    const certGrid = document.getElementById('cert-grid');

    if (addCertBtn && certUpload && certGrid) {
        addCertBtn.addEventListener('click', () => {
            certUpload.click();
        });

        certUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const newCard = document.createElement('div');
                    newCard.className = 'grid-card show';
                    newCard.style.opacity = '1';
                    newCard.style.filter = 'blur(0)';
                    newCard.style.transform = 'translateY(0)';
                    newCard.innerHTML = `
                        <img src="${event.target.result}" alt="Certificate" class="cert-img">
                        <h3>New Certificate</h3>
                        <p>Uploaded just now</p>
                    `;
                    certGrid.insertBefore(newCard, addCertBtn);
                };
                reader.readAsDataURL(file);
            }
            certUpload.value = ''; // Reset input
        });
    }

    // 9. Add Project Logic
    const addProjectBtn = document.getElementById('add-project-btn');
    const projectUpload = document.getElementById('project-upload');
    const projectGrid = document.getElementById('project-grid');

    if (addProjectBtn && projectUpload && projectGrid) {
        addProjectBtn.addEventListener('click', () => {
            projectUpload.click();
        });

        projectUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const newCard = document.createElement('div');
                    newCard.className = 'grid-card show';
                    newCard.style.opacity = '1';
                    newCard.style.filter = 'blur(0)';
                    newCard.style.transform = 'translateY(0)';
                    newCard.innerHTML = `
                        <img src="${event.target.result}" alt="Project" class="project-img">
                        <h3>New Project</h3>
                        <p>Uploaded just now</p>
                    `;
                    projectGrid.insertBefore(newCard, addProjectBtn);
                };
                reader.readAsDataURL(file);
            }
            projectUpload.value = ''; // Reset input
        });
    }
});
