// Typed effect
 var typed = new Typed(".text", { strings:
     ["Simple but terrible", "Normal Person", "Student", "Friendly Guy"],
      typeSpeed: 70, backSpeed: 50, backDelay: 1000, loop: true });
// =========================
// CONTACT FORM MODAL SYSTEM
// =========================

document.addEventListener("DOMContentLoaded", () => {

    const loader = document.getElementById("loader");
const loaderText = document.querySelector(".loader-text");

const messages = [
    "Loading...",
    "Please wait...",
    "heto na...",
    "hetoo naaa...",
    "WAAAHHHHH!!!!..."
];

let index = 0;

// change text every 800ms (slower = visible)
const textInterval = setInterval(() => {
    loaderText.textContent = messages[index];
    index = (index + 1) % messages.length;
}, 800);

// show loader at least 3.5 seconds
window.addEventListener("load", () => {
    setTimeout(() => {
        clearInterval(textInterval); // stop text switching

        loader.classList.add("hidden");

        // optional cleanup
        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 4700); // ⬅️ IMPORTANT: increase time
});

    const form = document.getElementById("contactForm");
    const modal = document.getElementById("successModal");
    const closeModal = document.getElementById("closeModal");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // ❗ prevents scroll + reload

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        if (!name || !email || !message) return;

        // SHOW MODAL
        modal.style.display = "flex";

        // RESET FORM
        form.reset();
    });

    // CLOSE BUTTON
    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // CLICK OUTSIDE MODAL
    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });


    tsParticles.load("tsparticles", {
    fullScreen: { enable: false },
    particles: {
        number: {
            value: 60
        },
        color: {
            value: "#0ef"
        },
        shape: {
            type: "circle"
        },
        opacity: {
            value: 0.5
        },
        size: {
            value: 3
        },
        move: {
            enable: true,
            speed: 1,
            direction: "none",
            outModes: "out"
        },
        links: {
            enable: true,
            color: "#0ef",
            distance: 150,
            opacity: 0.4
        }
    }
});
    const toggleBtn = document.getElementById("themeToggle");

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");

            toggleBtn.textContent =
                document.body.classList.contains("light-mode")
                    ? "☀️"
                    : "🌙";
        });
    }
});

