document.addEventListener('DOMContentLoaded', () => {
    // 1. Loading Screen
    const loader = document.querySelector('.loader');
    window.onload = () => {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
    };

    // 2. Typewriter Effect
    const typeText = document.getElementById('type-text');
    const words = ["Scalable Systems", "Interactive UIs", "Digital Experiences"];
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIdx];
        if (isDeleting) {
            typeText.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typeText.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
        }

        let typeSpeed = isDeleting ? 100 : 200;
        if (!isDeleting && charIdx === currentWord.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
        }
        setTimeout(type, typeSpeed);
    }
    type();

    // 3. Scroll Reveal Logic (Generics)
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(el => revealObserver.observe(el));

    // 3a. Animated Progress Bars Logic (Specific)
    const progressBars = document.querySelectorAll('.progress');
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Get the intended width from the inline style set in HTML
                // (e.g., style="width: 95%")
                const targetWidth = entry.target.parentElement.nextElementSibling.innerText.includes('%') 
                    ? entry.target.parentElement.nextElementSibling.innerText
                    : '85%'; // Fallback if data is missing

                // Check for hardcoded fallback, let's prioritize HTML inline style width
                const style = window.getComputedStyle(entry.target);
                const finalWidth = entry.target.getAttribute('style').match(/width:\s*(\d+%)/)[1];

                // Ensure initial state is 0, then animate
                entry.target.style.width = '0%';
                setTimeout(() => {
                    entry.target.style.width = finalWidth;
                }, 100);
                progressObserver.unobserve(entry.target); // Animate only once
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => progressObserver.observe(bar));

    // 4. Sticky Navbar
    const nav = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });

    // 5. Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            projects.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 6. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksLi = document.querySelectorAll('.nav-links li a');
    
    // Toggle menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('mobile-active');
    });

    // Close menu when a link is clicked (UX improvement)
    navLinksLi.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('mobile-active');
        });
    });

    // 7. Form Validation (Mockup)
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your message has been sent (Mockup).');
        form.reset();
    });

    // 8. Scroll Top
    const scrollTop = document.getElementById('scrollTop');
    window.addEventListener('scroll', () => {
        scrollTop.style.display = window.scrollY > 500 ? 'block' : 'none';
    });
    scrollTop.onclick = () => window.scrollTo(0, 0);
});