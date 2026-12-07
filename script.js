
function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.classList.toggle("show");
}

function showMessage(word) {
    const messages = {
        kiss: {
            emoji: "💋",
            text: "i wanna kiss you"
        },
        hug: {
            emoji: "♡",
            text: "Endless hugs"
        },
        love: {
            emoji: "💗",
            text: "Yours, forever in love."
        },
        angel: {
            emoji: "🪽",
            text: "i'm Your tiny angel"
        },
        miss: {
            emoji: "🦋",
            text: "Loved by you, kissed by you, held by you."
        }
    };

    const message = messages[word];
    if (!message) return;

    const box = document.getElementById("message-box");
    const emoji = document.getElementById("message-emoji");
    const text = document.getElementById("message-text");

    emoji.textContent = message.emoji;
    text.textContent = message.text;

    // Create the background overlay
    let overlay = document.getElementById("message-overlay");

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "message-overlay";
        document.body.appendChild(overlay);

        overlay.addEventListener("click", closeMessage);
    }

    overlay.classList.add("active");

    box.classList.remove("show");
    void box.offsetWidth;
    box.classList.add("show");

    // Remove old hearts
    box.querySelectorAll(".popup-heart").forEach(heart => {
        heart.remove();
    });

    // Create floating hearts
    const hearts = ["♡", "♥", "୨୧", "✧", "♡", "♥"];

    hearts.forEach((symbol, index) => {
        const heart = document.createElement("span");

        heart.className = "popup-heart";
        heart.textContent = symbol;

        heart.style.left = [5, 85, 15, 90, 45, 55][index] + "%";
        heart.style.top = [5, 15, 85, 75, -15, 95][index] + "%";
        heart.style.animationDelay = (index * 0.15) + "s";

        box.appendChild(heart);

        setTimeout(() => heart.remove(), 2500);
    });
}

function closeMessage() {
    const box = document.getElementById("message-box");
    const overlay = document.getElementById("message-overlay");

    if (box) {
        box.classList.remove("show");
        box.querySelectorAll(".popup-heart").forEach(heart => {
            heart.remove();
        });
    }

    if (overlay) {
        overlay.classList.remove("active");
    }
}

function showMemory(index) {
    const memories = [
        {
            emoji: "♡",
            text: "Every first moment with you became my favorite."
        },
        {
            emoji: "🦋",
            text: "You are my favorite person in this whole universe."
        },
        {
            emoji: "୨୧",
            text: "I wish I could keep every little moment with you forever."
        }
    ];

    const memory = memories[index];

    document.getElementById("memory-emoji").textContent = memory.emoji;
    document.getElementById("memory-text").textContent = memory.text;

    document.getElementById("memory-message").classList.add("show");
}

function closeMemory() {
    document.getElementById("memory-message").classList.remove("show");
}

function openLetter() {
    const envelope = document.querySelector(".envelope");

    envelope.classList.toggle("open");

    const hint = document.querySelector(".envelope-hint");

    if (envelope.classList.contains("open")) {
        hint.textContent = "♡ a little letter, just for you ♡";
    } else {
        hint.textContent = "✧ tap the envelope to open ✧";
    }
}

function unlockSecret() {
    const password = document.getElementById("secret-password").value;
    const error = document.getElementById("secret-error");
    const message = document.getElementById("secret-message");

    const correctPassword = "2026";

    if (password === correctPassword) {
        message.classList.add("show");
        error.textContent = "";
        document.querySelector(".secret-box").style.display = "none";
    } else {
        error.textContent = "Wrong password, my love! Try again ♡";
    }
}

function toggleMusicPlayer() {
    const player = document.getElementById("music-player");

    player.classList.toggle("show");
}
function toggleAudio() {
    const audio = document.getElementById("myAudio");
    const button = document.querySelector(".play-button");

    if (audio.paused) {
        audio.play();
        button.textContent = "Ⅱ";
    } else {
        audio.pause();
        button.textContent = "▶";
    }
}