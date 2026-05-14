document.addEventListener("DOMContentLoaded", () => {
    // /* ==========================================
    //    CUSTOM CURSOR & MAGNETIC BUTTONS
    //    ========================================== */
    // const cursor = document.querySelector('.cursor-glow');
    // const links = document.querySelectorAll('a, button, .service-card, .gallery-item, input, select, textarea');

    // // Only activate custom cursor for non-touch devices
    // if(window.matchMedia("(pointer: fine)").matches) {
    //     document.addEventListener('mousemove', (e) => {
    //         cursor.style.left = e.clientX + 'px';
    //         cursor.style.top = e.clientY + 'px';
    //     });

    //     links.forEach(link => {
    //         link.addEventListener('mouseenter', () => cursor.classList.add('hover-effect'));
    //         link.addEventListener('mouseleave', () => cursor.classList.remove('hover-effect'));
    //     });
    // }

    /* ==========================================
       THEME TOGGLE
       ========================================== */
    const themeBtn = document.getElementById('theme-btn');
    const icon = themeBtn.querySelector('i');

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    });

    /* ==========================================
       SCROLL EFFECTS (Navbar, Progress, Parallax)
       ========================================== */
    const navbar = document.getElementById('navbar');
    const progressBar = document.querySelector('.scroll-progress');
    const backToTop = document.querySelector('.back-to-top');
    const parallaxImg = document.querySelector('.parallax-img');

    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;

        // Navbar Blur
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
            backToTop.classList.add('active');
        } else {
            navbar.classList.remove('scrolled');
            backToTop.classList.remove('active');
        }

        // Scroll Progress Bar
        let docHeight = document.body.scrollHeight - window.innerHeight;
        let scrollPercent = (scrollY / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';

        // Hero Parallax Effect
        if (parallaxImg && scrollY < window.innerHeight) {
            parallaxImg.style.transform = `translateY(${scrollY * 0.4}px)`;
        }
    });

    /* ==========================================
       SCROLL REVEAL ANIMATIONS (Intersection Observer)
       ========================================== */
    const reveals = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    /* ==========================================
       FORM SUBMISSION SIMULATION
       ========================================== */
    const form = document.getElementById('booking-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            // Animation for submit
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            btn.style.pointerEvents = 'none';

            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check-circle"></i> Booking Confirmed!';
                btn.style.background = '#28a745';
                btn.style.boxShadow = '0 0 20px rgba(40, 167, 69, 0.4)';
                
                // Reset form
                form.reset();

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.boxShadow = '';
                    btn.style.pointerEvents = 'auto';
                }, 3000);
            }, 1500);
        });
    }
});