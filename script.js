/*scroll reveal*/

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});
/* typing text*/

const typingText = document.getElementById("typing-text");

if (typingText) {

    const words = [
        "Naira's Portfolio",
        "Creative Portfolio"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent = currentWord.substring(0, charIndex);

        let speed = deleting ? 50 : 100;

        // Jika tulisan sudah selesai diketik
        if (!deleting && charIndex === currentWord.length) {
            deleting = true;
            speed = 1500;
        }

        // Jika tulisan sudah terhapus
        else if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    // Mulai typing effect
    typingText.textContent = "";
    typeEffect();
}
/* lightbox sertifikat */
const certificateImages = document.querySelectorAll(".cert-card img");

const lightbox = document.createElement("div");
lightbox.className = "lightbox";

lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Tutup">&times;</button>
    <img src="" alt="Sertifikat diperbesar">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".lightbox-close");

// Klik sertifikat untuk memperbesar
certificateImages.forEach((image) => {
    image.addEventListener("click", () => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.classList.add("active");
    });
});

// Tutup lightbox
closeButton.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

// Tutup jika klik area gelap
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.classList.remove("active");
    }
});

// Tutup dengan tombol Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        lightbox.classList.remove("active");
    }
});

function openProject() {
    document.getElementById("projectModal").classList.add("active");
}

function closeProject() {
    document.getElementById("projectModal").classList.remove("active");
}

// Membuka detail project
function openProject() {
    let modal = document.getElementById("projectModal");

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

// Menutup detail project
function closeProject() {
    let modal = document.getElementById("projectModal");

    modal.classList.remove("active");
    document.body.style.overflow = "auto";
}

// Menutup ketika area luar diklik
document.getElementById("projectModal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeProject();
    }
});

// Menutup dengan tombol Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeProject();
    }
});
function openDashboard() {
    document.getElementById("dashboardModal")
        .classList.add("active");

    document.body.style.overflow = "hidden";
}

function closeDashboard() {
    document.getElementById("dashboardModal")
        .classList.remove("active");

    document.body.style.overflow = "auto";
}