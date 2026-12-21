// --- 0. Smooth Scroll to Top on Refresh / Reopen ---
function smoothScrollToTop() {
    const startY = window.scrollY;
    if (startY <= 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.scrollTo(0, 0);
        return;
    }

    const duration = Math.min(900, Math.max(450, startY * 0.35));
    const startTime = performance.now();
    const html = document.documentElement;
    let cancelled = false;
    let rafId = null;

    // Temporarily disable CSS smooth scrolling so per-frame rAF updates don't stutter
    html.style.scrollBehavior = "auto";

    function cleanup() {
        html.style.scrollBehavior = "";
        window.removeEventListener("wheel", cancel);
        window.removeEventListener("touchstart", cancel);
        window.removeEventListener("keydown", onKeyCancel);
    }

    function cancel() {
        cancelled = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
        cleanup();
    }

    function onKeyCancel(e) {
        if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
            cancel();
        }
    }

    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("keydown", onKeyCancel);

    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(now) {
        if (cancelled) return;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);

        window.scrollTo(0, Math.round(startY * (1 - eased)));

        if (progress < 1) {
            rafId = requestAnimationFrame(step);
        } else {
            cleanup();
        }
    }

    rafId = requestAnimationFrame(step);
}

function resetToTopOnEntry() {
    if (window.location.hash) {
        try {
            history.replaceState(null, "", window.location.pathname + window.location.search);
        } catch {
            // Ignore SecurityError on strict file:// contexts
        }
    }

    // Wait two frames so browser scroll restoration settles before gliding up
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            if (window.scrollY > 0) {
                smoothScrollToTop();
            }
        });
    });
}

window.addEventListener("load", resetToTopOnEntry);
window.addEventListener("pageshow", (e) => {
    if (e.persisted) resetToTopOnEntry();
});

document.addEventListener("DOMContentLoaded", () => {
    // --- 1. Set Copyright Year ---
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // --- 2. Mobile Menu ---
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.getElementById("main-nav");
    const navLinks = document.querySelectorAll(".nav-links a");

    function setMenuOpen(isOpen) {
        if (!menuToggle || !mainNav) return;
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        mainNav.classList.toggle("open", isOpen);
        document.body.style.overflow = isOpen ? "hidden" : "";
    }

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
            setMenuOpen(!isOpen);
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                if (mainNav.classList.contains("open")) setMenuOpen(false);
            });
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768 && mainNav.classList.contains("open")) {
                setMenuOpen(false);
            }
        });
    }

    // --- 3. Sticky Header & Active Nav (rAF-throttled passive scroll) ---
    const header = document.getElementById("site-header");
    const navSections = Array.from(document.querySelectorAll("section[id]")).filter(sec =>
        document.querySelector(`.nav-links a[href="#${sec.id}"]`)
    );
    let currentActiveId = null;
    let scrollTicking = false;

    function updateOnScroll() {
        scrollTicking = false;

        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 60);
        }

        let activeId = null;
        const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;

        if (nearBottom && navSections.length > 0) {
            activeId = navSections[navSections.length - 1].id;
        } else if (window.scrollY >= 100) {
            const offset = (header ? header.offsetHeight : 80) + 100;
            for (const sec of navSections) {
                if (sec.getBoundingClientRect().top <= offset) {
                    activeId = sec.id;
                }
            }
        }

        if (activeId !== currentActiveId) {
            currentActiveId = activeId;
            navLinks.forEach(link => {
                link.classList.toggle("active", activeId !== null && link.getAttribute("href") === `#${activeId}`);
            });
        }
    }

    window.addEventListener("scroll", () => {
        if (!scrollTicking) {
            scrollTicking = true;
            window.requestAnimationFrame(updateOnScroll);
        }
    }, { passive: true });
    updateOnScroll();

    // --- 4. Scroll Reveal ---
    const reveals = document.querySelectorAll(".reveal");
    if (reveals.length > 0 && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.1 });

        reveals.forEach(el => revealObserver.observe(el));
    } else {
        reveals.forEach(el => el.classList.add("active"));
    }

    // --- 5. Performances Helpers ---
    function getTodayISO() {
        const now = new Date();
        return [
            now.getFullYear(),
            String(now.getMonth() + 1).padStart(2, "0"),
            String(now.getDate()).padStart(2, "0")
        ].join("-");
    }

    function formatDisplayDate(isoDate) {
        const [year, month, day] = isoDate.split("-").map(Number);
        return new Date(year, month - 1, day).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
    }

    function renderPerformanceList(container, items, emptyMessage) {
        if (!container) return;
        container.innerHTML = "";

        if (items.length === 0) {
            const empty = document.createElement("div");
            empty.className = "empty-state";
            empty.textContent = emptyMessage;
            container.appendChild(empty);
            return;
        }

        const fragment = document.createDocumentFragment();
        items.forEach(p => {
            const row = document.createElement("div");
            row.className = "performance-item";

            const dateEl = document.createElement("div");
            dateEl.className = "perf-date";
            dateEl.textContent = formatDisplayDate(p.date);

            const eventEl = document.createElement("div");
            eventEl.className = "perf-event";
            eventEl.textContent = p.event;

            if (p.role) {
                const roleEl = document.createElement("div");
                roleEl.className = "perf-role";
                roleEl.textContent = p.role;
                eventEl.appendChild(roleEl);
            }

            const venueEl = document.createElement("div");
            venueEl.className = "perf-venue";
            venueEl.textContent = p.venue;

            row.append(dateEl, eventEl, venueEl);
            fragment.appendChild(row);
        });

        container.appendChild(fragment);
    }

    // --- 5. Tabs Logic (Click + Arrow Keys) ---
    const tabBtns = Array.from(document.querySelectorAll(".tab-btn"));
    const tabPanels = document.querySelectorAll(".tab-panel");

    function activateTab(btn) {
        if (!btn) return;
        tabBtns.forEach(b => {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
        });
        tabPanels.forEach(p => p.classList.add("hidden"));

        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        const target = document.getElementById(btn.getAttribute("aria-controls"));
        if (target) target.classList.remove("hidden");
    }

    tabBtns.forEach((btn, index) => {
        btn.addEventListener("click", () => activateTab(btn));
        btn.addEventListener("keydown", (e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                const dir = e.key === "ArrowRight" ? 1 : -1;
                const nextBtn = tabBtns[(index + dir + tabBtns.length) % tabBtns.length];
                activateTab(nextBtn);
                nextBtn.focus();
            }
        });
    });

    // --- 6. Render Performances (auto-sorted into Upcoming / Past by today's date) ---
    if (typeof performances !== "undefined") {
        const today = getTodayISO();
        const upcoming = performances
            .filter(p => p.date >= today)
            .sort((a, b) => a.date.localeCompare(b.date)); // Soonest first
        const past = performances
            .filter(p => p.date < today)
            .sort((a, b) => b.date.localeCompare(a.date)); // Most recent first

        renderPerformanceList(
            document.getElementById("upcoming-list"),
            upcoming,
            "New dates coming soon. Follow along for updates."
        );
        renderPerformanceList(
            document.getElementById("past-list"),
            past,
            "No past performances listed yet."
        );

        // Automatically open Past when there are no upcoming performances yet
        if (upcoming.length === 0 && past.length > 0) {
            activateTab(document.getElementById("tab-past"));
        }
    }

    // --- 7. Render Media & Click-to-Play Video Facades ---
    const videoGrid = document.getElementById("video-grid");
    if (typeof videos !== "undefined" && videoGrid) {
        videos.forEach(v => {
            const card = document.createElement("div");
            card.className = "video-card";

            const facadeBtn = document.createElement("button");
            facadeBtn.type = "button";
            facadeBtn.className = "video-facade";
            facadeBtn.setAttribute("aria-label", `Play video: ${v.title}`);

            const thumb = document.createElement("img");
            thumb.src = `https://img.youtube.com/vi/${v.id}/maxresdefault.jpg`;
            thumb.alt = v.title;
            thumb.loading = "lazy";
            thumb.decoding = "async";

            // Fall back to hqdefault.jpg if maxresdefault doesn't exist
            const fallbackSrc = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`;
            thumb.addEventListener("error", () => {
                if (thumb.src !== fallbackSrc) thumb.src = fallbackSrc;
            });
            thumb.addEventListener("load", () => {
                if (thumb.naturalWidth <= 120 && thumb.src !== fallbackSrc) {
                    thumb.src = fallbackSrc;
                }
            });

            const playIcon = document.createElement("span");
            playIcon.className = "play-btn";
            playIcon.setAttribute("aria-hidden", "true");

            facadeBtn.append(thumb, playIcon);

            facadeBtn.addEventListener("click", () => {
                const wrapper = document.createElement("div");
                wrapper.className = "video-facade";

                const iframe = document.createElement("iframe");
                iframe.src = `https://www.youtube.com/embed/${v.id}?autoplay=1`;
                iframe.title = v.title;
                iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
                iframe.allowFullscreen = true;

                wrapper.appendChild(iframe);
                facadeBtn.replaceWith(wrapper);
            }, { once: true });

            const caption = document.createElement("p");
            caption.className = "video-caption";
            caption.textContent = v.title;

            card.append(facadeBtn, caption);
            videoGrid.appendChild(card);
        });
    }

    // --- 8. Lightbox Gallery ---
    const photoGrid = document.getElementById("photo-grid");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCloseBtn = document.querySelector(".lightbox-close");
    const lightboxPrevBtn = document.querySelector(".lightbox-prev");
    const lightboxNextBtn = document.querySelector(".lightbox-next");
    const galleryItems = typeof gallery !== "undefined" ? gallery : [];
    let currentImageIndex = 0;
    let lastFocusedElement = null;

    if (photoGrid && galleryItems.length > 0) {
        galleryItems.forEach((g, index) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "photo-btn";
            btn.setAttribute("aria-label", `View photo: ${g.alt}`);

            const img = document.createElement("img");
            img.src = g.src;
            img.alt = g.alt;
            img.loading = "lazy";
            img.decoding = "async";

            btn.appendChild(img);
            btn.addEventListener("click", () => openLightbox(index));
            photoGrid.appendChild(btn);
        });
    }

    function updateLightboxImage() {
        if (galleryItems.length > 0 && lightboxImg) {
            lightboxImg.src = galleryItems[currentImageIndex].src;
            lightboxImg.alt = galleryItems[currentImageIndex].alt;
        }
    }

    function openLightbox(index) {
        if (!lightbox || galleryItems.length === 0) return;
        lastFocusedElement = document.activeElement;
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.removeAttribute("hidden");
        document.body.style.overflow = "hidden";
        lightboxCloseBtn?.focus();
    }

    function closeLightbox() {
        if (!lightbox || lightbox.hasAttribute("hidden")) return;
        lightbox.setAttribute("hidden", "");
        document.body.style.overflow = "";
        lastFocusedElement?.focus();
    }

    function showPrevImage() {
        if (galleryItems.length === 0) return;
        currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
        updateLightboxImage();
    }

    function showNextImage() {
        if (galleryItems.length === 0) return;
        currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
        updateLightboxImage();
    }

    lightboxCloseBtn?.addEventListener("click", closeLightbox);
    lightboxPrevBtn?.addEventListener("click", showPrevImage);
    lightboxNextBtn?.addEventListener("click", showNextImage);

    lightbox?.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (lightbox && !lightbox.hasAttribute("hidden")) {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") showPrevImage();
            if (e.key === "ArrowRight") showNextImage();
        } else if (e.key === "Escape" && mainNav?.classList.contains("open")) {
            setMenuOpen(false);
            menuToggle?.focus();
        }
    });

    // --- 9. Contact Form Topic Pre-Select & Submission ---
    const topicSelect = document.getElementById("topic");
    if (topicSelect) {
        document.querySelectorAll("[data-topic]").forEach(link => {
            link.addEventListener("click", () => {
                const targetTopic = link.getAttribute("data-topic");
                if (targetTopic) topicSelect.value = targetTopic;
            });
        });
    }

    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm && formStatus) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            if (contactForm.action.includes("YOUR_FORM_ID")) {
                formStatus.textContent = "Contact form is not connected yet (Formspree ID still needs to be set).";
                formStatus.className = "form-status error";
                return;
            }

            if (submitBtn) submitBtn.disabled = true;
            formStatus.textContent = "Sending...";
            formStatus.className = "form-status";

            try {
                const response = await fetch(contactForm.action, {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: { "Accept": "application/json" }
                });

                if (response.ok) {
                    formStatus.textContent = "Message sent successfully. Thank you!";
                    formStatus.classList.add("success");
                    contactForm.reset();
                } else {
                    throw new Error("Submission failed");
                }
            } catch {
                formStatus.textContent = "Oops! There was a problem sending your message. Please try again.";
                formStatus.classList.add("error");
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }
});