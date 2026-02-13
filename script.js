// PAGE 1 LOGIC
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const guiltText = document.getElementById("guiltText");

let yesSize = 1;
let guiltIndex = 0;

// Guilt messages
const guiltMessages = [
    "Ugghh, You don't love me? 🥺",
    "It will break my heart!!😭",
    "Please think again 💔",
    "Are you sure? 😢",
    "Last chance… click YES ❤️"
];

// Angry cat media (MP4s and images)
const angryCats = [
    "angrycat.mp4",
    "ancat.jpeg",
    "angcat.mp4",
    "angrycat.mp4",
    "angcat.mp4"
];

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 400);

// NO button click
noBtn.addEventListener("click", function() {
    yesSize += 0.2;
    yesBtn.style.transform = "scale(" + yesSize + ")";

    // Clear previous cat + message
    guiltText.innerHTML = "";

    // Add guilt message
    const msgContainer = document.createElement("div");
    msgContainer.textContent = guiltMessages[guiltIndex % guiltMessages.length];
    msgContainer.style.margin = "10px auto";
    guiltText.appendChild(msgContainer);

    // Add angry cat
    const catFile = angryCats[guiltIndex % angryCats.length];
    if (catFile.endsWith(".mp4")) {
        const catVideo = document.createElement("video");
        catVideo.src = catFile;
        catVideo.width = 150;
        catVideo.height = 150;
        catVideo.autoplay = true;
        catVideo.loop = true;
        catVideo.muted = true;
        catVideo.style.display = "block";
        catVideo.style.margin = "10px auto";
        guiltText.appendChild(catVideo);
    } else {
        const catImg = document.createElement("img");
        catImg.src = catFile;
        catImg.width = 150;
        catImg.height = 150;
        catImg.style.display = "block";
        catImg.style.margin = "10px auto";
        guiltText.appendChild(catImg);
    }

    guiltIndex++;
});

// YES button click → page 2
yesBtn.addEventListener("click", function() {
    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");
});

// PAGE 2 LOGIC → NEXT button
document.getElementById("nextBtn").addEventListener("click", function() {
    document.getElementById("page2").classList.remove("active");
    document.getElementById("page3").classList.add("active");
    typeShayari();
});

// PAGE 3 LOGIC → typing effect
const shayariText = 
`From the moment you came into my life, everything felt brighter and warmer. 💖
You are not just my Valentine, you are my comfort, my happiness, and my favorite person.
Every smile of yours makes my heart feel safe.
I don’t just want one Valentine’s Day with you… I want every day, every laugh, every dream, and every future moment with you.
Forever starts with you. 💍❤️`;

function typeShayari() {
    let i = 0;
    const element = document.getElementById("shayariText");
    function typing() {
        if (i < shayariText.length) {
            element.innerHTML += shayariText.charAt(i);
            i++;
            setTimeout(typing, 40);
        }
    }
    typing();
}