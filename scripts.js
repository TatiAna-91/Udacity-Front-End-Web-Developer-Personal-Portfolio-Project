// =======================================================
// Utility: Load JSON with safety
// =======================================================
async function loadJSON(path) {
    try {
        const res = await fetch(path);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } catch (err) {
        console.error("JSON Load Error:", err);
        return null;
    }
}

// =======================================================
// Safe Access Helpers
// =======================================================
function safeText(value, fallback = "Not available") {
    return value && value.trim() !== "" ? value : fallback;
}

function safeImage(value, fallback = "/images/placeholder.png") {
    return value && value.trim() !== "" ? value : fallback;
}

// =======================================================
// Render ABOUT ME
// =======================================================
function renderAboutMe(data) {
    const aboutSection = document.getElementById("aboutMe");
    if (!aboutSection || !data) return;

    const headshot = safeImage(data.headshot);
    const bio = safeText(data.bio);

    // No innerHTML allowed → build manually
    const img = document.createElement("img");
    img.src = headshot;
    img.alt = "Headshot";
    img.classList.add("about-headshot");

    const text = document.createElement("p");
    text.textContent = bio;

    aboutSection.append(img, text);
}

// =======================================================
// Render PROJECT CARDS
// =======================================================
function renderProjectsList(projects) {
    const container = document.getElementById("projectList");
    if (!projects || !container) return;

    container.innerHTML = "";

    const fragment = document.createDocumentFragment();

    projects.forEach(project => {
        const card = document.createElement("div");
        card.classList.add("projectCard");

        // Store data for spotlight
        card.dataset.title = safeText(project.name);
        card.dataset.description = safeText(project.short_description);
        card.dataset.img = safeImage(project.card_image);

        // Background image
        card.style.backgroundImage = `url(${card.dataset.img})`;
        card.style.backgroundSize = "cover";
        card.style.backgroundPosition = "center";

        // Card content (no innerHTML)
        const contentWrap = document.createElement("div");
        contentWrap.classList.add("projectCardContent");

        const titleEl = document.createElement("h3");
        titleEl.textContent = card.dataset.title;

        const descEl = document.createElement("p");
        descEl.textContent = card.dataset.description;

        contentWrap.append(titleEl, descEl);
        card.append(contentWrap);

        fragment.append(card);
    });

    container.append(fragment);
}

// =======================================================
// Spotlight
// =======================================================
function initSpotlight(projects) {
    const spotlightImg = document.getElementById("spotlight-img");
    const spotlightTitle = document.getElementById("spotlight-title");
    const spotlightDesc = document.getElementById("spotlight-description");

    const cards = document.querySelectorAll(".projectCard");

    if (!cards.length) return;

    // Default → first project
    const first = cards[0];
    spotlightImg.src = first.dataset.img;
    spotlightTitle.textContent = first.dataset.title;
    spotlightDesc.textContent = first.dataset.description;

    // Card click → update spotlight
    cards.forEach(card => {
        card.addEventListener("click", () => {
            spotlightImg.src = card.dataset.img;
            spotlightTitle.textContent = card.dataset.title;
            spotlightDesc.textContent = card.dataset.description;
        });
    });
}

// =======================================================
// Initialize App
// =======================================================
async function init() {
    const aboutData = await loadJSON("/data/about.json");
    const projectData = await loadJSON("/data/projects.json");

    renderAboutMe(aboutData);
    renderProjectsList(projectData);
    initSpotlight(projectData);
}

// =======================================================
// DOM Ready
// =======================================================
document.addEventListener("DOMContentLoaded", init);


initScrollArrows();

function initScrollArrows() {
    const projectList = document.getElementById("projectList");
    const arrowLeft = document.querySelector(".arrow-left");
    const arrowRight = document.querySelector(".arrow-right");
    const SCROLL_STEP = 200;

    if (!projectList || !arrowLeft || !arrowRight) return;

    function isMobile() {
        return window.matchMedia('(max-width: 768px)').matches;
    }

    arrowLeft.addEventListener("click", () => {
        if (isMobile()) {
            projectList.scrollBy({ left: -SCROLL_STEP, behavior: "smooth" });
        } else {
            projectList.scrollBy({ top: -SCROLL_STEP, behavior: "smooth" });
        }
    });

    arrowRight.addEventListener("click", () => {
        if (isMobile()) {
            projectList.scrollBy({ left: SCROLL_STEP, behavior: "smooth" });
        } else {
            projectList.scrollBy({ top: SCROLL_STEP, behavior: "smooth" });
        }
    });
}

async function init() {
    const aboutData = await loadJSON("/data/about.json");
    const projectData = await loadJSON("/data/projects.json");

    renderAboutMe(aboutData);
    renderProjectsList(projectData);
    initSpotlight(projectData);

   
    initScrollArrows();
}
