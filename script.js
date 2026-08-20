// ==========================================
// AKSHARA BIRTHDAY WEBSITE
// ==========================================


// Opening screen se Birthday screen
function openSurprise() {

    const opening = document.getElementById("opening");
    const birthday = document.getElementById("birthday");

    opening.style.display = "none";

    birthday.classList.add("show");

    // Page ko top par le jao
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Confetti effect
    createConfetti();
}


// Final romantic message open
function showMessage() {

    const finalMessage = document.getElementById("finalMessage");

    finalMessage.classList.add("show");

    createConfetti();
}


// Final message close
function closeMessage() {

    const finalMessage = document.getElementById("finalMessage");

    finalMessage.classList.remove("show");
}


// ==========================================
// CONFETTI
// ==========================================

function createConfetti() {

    const symbols = [
        "❤️",
        "💕",
        "💖",
        "💗",
        "💘",
        "✨",
        "🌸"
    ];

    for (let i = 0; i < 35; i++) {

        const confetti = document.createElement("div");

        confetti.innerHTML =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-30px";

        confetti.style.fontSize =
            (Math.random() * 18 + 15) + "px";

        confetti.style.zIndex = "9999";
        confetti.style.pointerEvents = "none";

        confetti.style.transition =
            "transform 4s linear, opacity 4s linear";

        document.body.appendChild(confetti);


        setTimeout(() => {

            confetti.style.transform =
                `translateY(110vh) rotate(${Math.random() * 720}deg)`;

            confetti.style.opacity = "0";

        }, 50);


        setTimeout(() => {

            confetti.remove();

        }, 4500);
    }
}


// ==========================================
// ESC KEY SE POPUP CLOSE
// ==========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeMessage();

    }

});