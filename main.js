import { animate } from "animejs";

// hint timer

const hint = document.querySelector("#poster-hint");

const HINT_DELAY = 10000;

let hintTimer;

function startHintTimer() {
    clearTimeout(hintTimer);

    hintTimer = setTimeout(() => {hint.classList.add("visible");}, HINT_DELAY);
}

function resetHintTimer() {
    hint.classList.remove("visible");
    startHintTimer();
}

startHintTimer();

// poster logic

const poster = document.querySelector("#poster");
const basePoster = document.querySelector(".base-poster");

let isDamaged = false;
let isAnimating = false;

function playRandomSound() {
    const index = Math.floor(Math.random() * 6) + 1;
    
    if (isDamaged) {
        var audio = new Audio(`audio/poster_place_${index}.mp3`);
    } else {
        var audio = new Audio(`audio/poster_destroy_${index}.mp3`);
    }
    audio.volume = 0.5;
    audio.play().catch(error => {
        console.error("Audio playback failed:", error);
    });
}

poster.addEventListener("click", () => {
    console.log("Poster clicked");
    if (isAnimating) return;

    isAnimating = true;

    if (!isDamaged) {
        // Base → Damaged
        playRandomSound();
        animate(basePoster, {
            opacity: 0,
            duration: 150,
            ease: "inOutQuad",

            onComplete: () => {
                isDamaged = true;
                isAnimating = false;
            }
        });
    } else {
        // Damaged → Base
        playRandomSound();
        animate(basePoster, {
            scale: [1.15, 1],
            rotate: [-2, 0],
            opacity: 1,
            duration: 300,
            ease: "outCubic",

            onComplete: () => {
                isDamaged = false;
                isAnimating = false;
            }
        });
    }
});

// essay buttons

const tabs = document.querySelectorAll(".document-tabs button");
const panels = document.querySelectorAll(".document-panel");

let activePanel = null;

function closePanels() {
    panels.forEach(panel => {
        panel.classList.remove("open");
    });

    tabs.forEach(tab => {
        tab.classList.remove("active");
    });

    activePanel = null;
}

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const panel = document.getElementById(tab.dataset.panel);

        if (activePanel === panel) {
            closePanels();
            return;
        }
        closePanels();

        panel.classList.add("open");
        tab.classList.add("active");

        activePanel = panel;
    });
});