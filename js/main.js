document.addEventListener("DOMContentLoaded", () => {
    // --- 1. Set Copyright Year ---
    document.getElementById("year").textContent = new Date().getFullYear();

    // --- 2. Mobile Menu & Focus Trap ---
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.getElementById("main-nav");
    const navLinks = document.querySelectorAll(".nav-links a");

    function toggleMenu() {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", !isExpanded);
        mainNav.classList.toggle("open");
        document.body.style.overflow = isExpanded ? "" : "hidden";
    }

    menuToggle.addEventListener("click", toggleMenu);
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (mainNav.classList.contains("open")) toggleMenu();
        });
    });

    // --- 3. Sticky Header & Active Nav ---
    const header = document.getElementById("site-header");
    const sections = document.querySelectorAll("section[id]");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 60) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    const observerOptions = { root: null, rootMargin: "-20% 0px -80% 0px", threshold: 0 };
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${id}`) link.classList.add("active");
                });
            }
        });
    }, observerOptions);
    sections.forEach(sec => navObserver.observe(sec));

    // --- 4. Scroll Reveal ---
    const reveals = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.1 });
    reveals.forEach(el => revealObserver.observe(el));

    // --- 5. Render Performances (from data.js) ---
    const renderPerformances = () => {
        const upcomingList = document.getElementById("upcoming-list");
        const pastList = document.getElementById("past-list");
        
        const upcoming = performances.filter(p => p.status === "upcoming").sort((a,b) => new Date(a.date) - new Date(b.date));
        const past = performances.filter(p => p.status === "past").sort((a,b) => new Date(b.date) - new Date(a.date));

        const createHTML = (data) => {
            if (data.length === 0) return `<div class="empty-state">New dates coming soon. Follow along for updates.</div>`;
            return data.map(p => `
                <div class="performance-item">
                    <div class="perf-date">${new Date(p.date + 'T12:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'})}</div>
                    <div class="perf-event">
                        ${p.event}
                        <div class="perf-role">${p.role}</div>
                    </div>
                    <div class="perf-venue">${p.venue}</div>
                </div>
            `).join("");
        };

        if(upcomingList) upcomingList.innerHTML = createHTML(upcoming);
        if(pastList) pastList.innerHTML = createHTML(past);
    };
    if (typeof performances !== 'undefined') renderPerformances();

    // --- 6. Tabs Logic ---
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            tabBtns.forEach(b => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); b.setAttribute("tabindex", "-1"); });
            tabPanels.forEach(p => p.classList.add("hidden"));

            const target = document.getElementById(e.target.getAttribute("aria-controls"));
            e.target.classList.add("active");
            e.target.setAttribute("aria-selected", "true");
            e.target.removeAttribute("tabindex");
            target.classList.remove("hidden");
        });
    });

    // --- 7. Render Media & Video Facades ---
    const videoGrid = document.getElementById("video-grid");
    if (typeof videos !== 'undefined' && videoGrid) {
        videos.forEach(v => {
            const facade = document.createElement('div');
            facade.className = 'video-facade';
            facade.innerHTML = `
                <img src="https://img.youtube.com/vi/${v.id}/maxresdefault.jpg" alt="${v.title}" loading="lazy">
                <div class="play-btn"></div>
            `;
            facade.addEventListener('click', () => {
                facade.innerHTML = `<iframe src="https://www.youtube.com/embed/${v.id}?autoplay=1" title="${v.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
            });
            videoGrid.appendChild(facade);
        });
    }

    // --- 8. Lightbox Gallery ---
    const photoGrid = document.getElementById("photo-grid");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    let currentImageIndex = 0;

    if (typeof gallery !== 'undefined' && photoGrid) {
        gallery.forEach((g, index) => {
            const img = document.createElement("img");
            img.src = g.src;
            img.alt = g.alt;
            img.loading = "lazy";
            img.addEventListener("click", () => openLightbox(index));
            photoGrid.appendChild(img);
        });
    }

    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.removeAttribute("hidden");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.setAttribute("hidden", "");
        document.body.style.overflow = "";
    }

    function updateLightboxImage() {
        if (gallery.length > 0) {
            lightboxImg.src = gallery[currentImageIndex].src;
            lightboxImg.alt = gallery[currentImageIndex].alt;
        }
    }

    document.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
    document.querySelector(".lightbox-prev")?.addEventListener("click", () => {
        currentImageIndex = (currentImageIndex - 1 + gallery.length) % gallery.length;
        updateLightboxImage();
    });
    document.querySelector(".lightbox-next")?.addEventListener("click", () => {
        currentImageIndex = (currentImageIndex + 1) % gallery.length;
        updateLightboxImage();
    });

    document.addEventListener("keydown", (e) => {
        if (!lightbox.hasAttribute("hidden")) {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") document.querySelector(".lightbox-prev").click();
            if (e.key === "ArrowRight") document.querySelector(".lightbox-next").click();
        }
    });

    // --- 9. Contact Form Validation & Submission ---
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            formStatus.textContent = "Sending...";
            formStatus.className = "form-status";

            const data = new FormData(contactForm);
            
            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: data,
                    headers: { 'Accept': 'application/json' }
                });
                
                if (response.ok) {
                    formStatus.textContent = "Message sent successfully. Thank you!";
                    formStatus.classList.add("success");
                    contactForm.reset();
                } else {
                    throw new Error();
                }
            } catch (error) {
                formStatus.textContent = "Oops! There was a problem sending your message. Please try again.";
                formStatus.classList.add("error");
            }
        });
    }
});
