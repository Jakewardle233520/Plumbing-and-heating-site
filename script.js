// Navbar 

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("show");
});

// Scroll-triggered animations
const scrollNodes = document.querySelectorAll(".scroll-animate");

const scrollObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in-view");
            scrollObserver.unobserve(entry.target);
        });
    },
    { threshold: 0.2 }
);

scrollNodes.forEach((node) => scrollObserver.observe(node));
