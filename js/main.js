const menu = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
const header = document.querySelector("header");
const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const year = document.getElementById("year");


// Mobile Menu

if (menu && navbar) {
    menu.addEventListener("click", () => {
        menu.classList.toggle("bx-x");
        navbar.classList.toggle("active");
    });

    // Close the mobile menu when a navigation link is clicked
    document.querySelectorAll(".navbar a").forEach((link) => {
        link.addEventListener("click", () => {
            menu.classList.remove("bx-x");
            navbar.classList.remove("active");
        });
    });
}


// Header shadow on scroll

window.addEventListener("scroll", () => {
    if (header) {
        header.classList.toggle("shadow", window.scrollY > 0);
    }
});


// Active nav link (underline the section currently in view)

const spySections = document.querySelectorAll("section[id]");
const spyLinks = document.querySelectorAll(".navbar a");

function setActiveLink() {
    let current = "home";
    spySections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 140) {
            current = section.id;
        }
    });
    spyLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
}

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);
setActiveLink();


// Current Year

if (year) {
    year.textContent = new Date().getFullYear();
}


// ScrollReveal Animations

if (typeof ScrollReveal === "function") {
    const sr = ScrollReveal({
        distance: "60px",
        duration: 1500,
        delay: 200,
        reset: false,
        cleanup: true // removes inline styles after reveal, so hover effects keep working
    });

    sr.reveal(".home-text", { origin: "left" });

    sr.reveal(".home-img", { delay: 400, origin: "right" });

    sr.reveal(
        ".about-title, .about-text, .heading, .box, .portfolio-box, .tech-box, .stack-category, .contact-form form, .social a",
        { origin: "bottom", interval: 100 }
    );
}


// Contact form (fetch + anti-bot delay)

const pageLoadTime = Date.now();

function showStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = type; // "success" or "error"
}

if (form && formStatus) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Anti-bot: too fast = probably a bot
        if (Date.now() - pageLoadTime < 5000) {
            showStatus(t("form.wait"), "error");
            return;
        }

        const button = form.querySelector(".send-btn");
        button.disabled = true;
        button.textContent = t("form.sending");
        showStatus("", "");

        try {
            const response = await fetch(form.action, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: new FormData(form)
            });
            const data = await response.json();

            if (response.ok && data.success) {
                showStatus(t("form.success"), "success");
                form.reset();
            } else {
                throw new Error(data.message || "Request failed");
            }
        } catch (error) {
            showStatus(t("form.error"), "error");
        } finally {
            button.disabled = false;
            button.textContent = t("contact.send");
        }
    });
}