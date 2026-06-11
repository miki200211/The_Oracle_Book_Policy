document.addEventListener("DOMContentLoaded", () => {
    // === Celestial Theme Toggle ===
    const themeToggleBtn = document.getElementById("themeToggle");
    const htmlElement = document.documentElement;

    // Check for saved theme preference, otherwise default to dark
    const savedTheme = localStorage.getItem("celestial-theme") || "dark";
    htmlElement.setAttribute("data-theme", savedTheme);

    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = htmlElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        
        // Apply theme with transit effect
        htmlElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("celestial-theme", newTheme);
    });

    // === Accordion Interactive Components ===
    const accordions = document.querySelectorAll(".accordion-item");

    accordions.forEach(item => {
        const btn = item.querySelector(".accordion-btn");
        const content = item.querySelector(".accordion-content");

        btn.addEventListener("click", () => {
            const isActive = item.classList.contains("active");

            // Close all other accordions for a cleaner drawer effect
            accordions.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains("active")) {
                    otherItem.classList.remove("active");
                    otherItem.querySelector(".accordion-content").style.maxHeight = null;
                }
            });

            // Toggle active state for clicked item
            if (isActive) {
                item.classList.remove("active");
                content.style.maxHeight = null;
            } else {
                item.classList.add("active");
                // Set max-height to scrollHeight to trigger transition smoothly
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    // === Scroll Spy / Interactive Table of Contents ===
    const sections = document.querySelectorAll(".policy-section");
    const tocLinks = document.querySelectorAll(".toc-link");

    // Configure Intersection Observer to highlight current active section
    const observerOptions = {
        root: null, // viewport
        rootMargin: "-20% 0px -60% 0px", // focus on the upper middle part of screen
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute("id");
                
                // Update TOC link active status
                tocLinks.forEach(link => {
                    const href = link.getAttribute("href").substring(1);
                    if (href === activeId) {
                        link.classList.add("active");
                    } else {
                        link.classList.remove("active");
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));

    // Smooth scroll offset adjustments if needed (handled by CSS, but keeping it robust)
    tocLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("href");
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 40; // margin offset
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});
