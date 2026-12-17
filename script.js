const body = document.body;
const themeButton = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
    body.classList.add("dark");
    themeIcon.textContent = "☀";
}

themeButton.addEventListener("click", () => {
    body.classList.toggle("dark");
    const isDark = body.classList.contains("dark");
    themeIcon.textContent = isDark ? "☀" : "☾";
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: .12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
        if (window.matchMedia("(pointer: coarse)").matches) return;
        const bounds = card.getBoundingClientRect();
        const rotateX = ((event.clientY - bounds.top) / bounds.height - .5) * -5;
        const rotateY = ((event.clientX - bounds.left) / bounds.width - .5) * 5;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});

const emailButton = document.querySelector(".email-button");
emailButton.addEventListener("click", async () => {
    const email = emailButton.dataset.email;
    try {
        await navigator.clipboard.writeText(email);
        emailButton.querySelector("b").textContent = "Copied!";
        setTimeout(() => { emailButton.querySelector("b").textContent = "Copy email ↗"; }, 1800);
    } catch {
        window.location.href = `mailto:${email}`;
    }
});

document.getElementById("year").textContent = new Date().getFullYear();
