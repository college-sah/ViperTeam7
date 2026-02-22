const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const navLinks = document.querySelectorAll(".menu a");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        menu.classList.toggle("active");
    });
}

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
        hamburger.classList.remove("active");
    });
});

document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
        menu.classList.remove("active");
        hamburger.classList.remove("active");
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
        menu.classList.remove("active");
        hamburger.classList.remove("active");
    }
});

const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage || 
        (currentPage === "" && linkPage === "index.html")) {
        link.classList.add("active");
    }
});