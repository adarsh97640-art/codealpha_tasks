/* ==========================
   Sticky Navbar Shadow
========================== */

const navbar = document.querySelector("header");

if (navbar) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.15)";
        } else {
            navbar.style.boxShadow = "0 2px 15px rgba(0,0,0,0.08)";
        }
    });
}


/* ==========================
   Smooth Scrolling
========================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const href = this.getAttribute("href");

        // ignore bare hashes that are not valid IDs (e.g. "#")
        if (!href || href === "#") return;

        let target = null;
        try {
            target = document.querySelector(href);
        } catch (err) {
            // invalid selector — do nothing
            return;
        }

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


/* ==========================
   Hero Button Alert
========================== */

const heroBtn = document.querySelector(".hero-btn");

if (heroBtn) {
    heroBtn.addEventListener("click", (e) => {

        e.preventDefault();

        alert("🚀 Welcome to NovaTech!");

    });
}


/* ==========================
   Contact Form Validation
========================== */

const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const nameEl = document.querySelector('input[type="text"]');
        const emailEl = document.querySelector('input[type="email"]');
        const messageEl = document.querySelector("textarea");

        const name = nameEl ? nameEl.value.trim() : "";
        const email = emailEl ? emailEl.value.trim() : "";
        const message = messageEl ? messageEl.value.trim() : "";

        if (name === "" || email === "" || message === "") {

            alert("Please fill in all fields.");

            return;

        }

        alert("✅ Thank you! Your message has been submitted.");

        form.reset();

    });
}


/* ==========================
   Fade-in Animation
========================== */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.2

});

sections.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "0.8s ease";

    observer.observe(section);

});


/* ==========================
   Back To Top Button
========================== */

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "30px";
topBtn.style.right = "30px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#2563eb";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "20px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.boxShadow = "0 5px 15px rgba(0,0,0,.2)";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});