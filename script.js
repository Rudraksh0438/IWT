// 1. Dark / Light Theme with localStorage (har page par yaad rahega)
const themeBtn = document.getElementById("themeBtn");
if (localStorage.getItem("siteTheme") === "light") {
    document.body.classList.add("light-mode");
}

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");
        const isLight = document.body.classList.contains("light-mode");
        localStorage.setItem("siteTheme", isLight ? "light" : "dark");
    });
}

// 2. Typing Effect on Home Page
const typingEl = document.getElementById("typingText");
if (typingEl) {
    const roles = [
        "B.E. CSE Undergraduate",
        "Frontend Web Developer",
        "C & Linux Programmer",
        "Blender 3D Digital Artist"
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function typeLoop() {
        const current = roles[roleIdx];
        if (!deleting) {
            typingEl.textContent = current.substring(0, charIdx + 1);
            charIdx++;
            if (charIdx === current.length) {
                deleting = true;
                setTimeout(typeLoop, 1200);
                return;
            }
        } else {
            typingEl.textContent = current.substring(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                deleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
            }
        }
        setTimeout(typeLoop, deleting ? 50 : 90);
    }
    typeLoop();
}

// 3. Project Search + Category Filter (projects.html)
const searchInput = document.getElementById("projectSearch");
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-item");
let activeCategory = "all";

function filterProjects() {
    const query = searchInput ? searchInput.value.toLowerCase() : "";
    projectCards.forEach(function (card) {
        const cat = card.getAttribute("data-category");
        const text = card.textContent.toLowerCase();
        const matchesCat = activeCategory === "all" || cat === activeCategory;
        const matchesText = text.includes(query);
        card.style.display = matchesCat && matchesText ? "" : "none";
    });
}

if (searchInput) {
    searchInput.addEventListener("input", filterProjects);
}

filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) {
            b.classList.remove("btn-danger");
            b.classList.add("btn-outline-secondary");
        });
        btn.classList.remove("btn-outline-secondary");
        btn.classList.add("btn-danger");
        activeCategory = btn.getAttribute("data-filter");
        filterProjects();
    });
});

// 4. Like Counter on Gallery Cards (gallery.html)
document.querySelectorAll(".like-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const span = btn.querySelector(".like-count");
        span.textContent = parseInt(span.textContent, 10) + 1;
        btn.classList.remove("btn-outline-danger");
        btn.classList.add("btn-danger");
    });
});

// 5. Contact Form Live Preview (contact.html)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("cName").value;
        const msg = document.getElementById("cMsg").value;
        const box = document.getElementById("replyBox");
        box.classList.remove("d-none");
        box.textContent = "Thanks " + name + "! Received your message: \"" + msg + "\"";
        contactForm.reset();
    });
}
