const cube = document.getElementById("cube");

let currentY = 0;

const texts = [
  "Web Developer",
  "Web Designer",
  "Backend Developer"
];

const typingText = document.getElementById("typingText");
const aboutTyping = document.getElementById("aboutTyping");

let textIndex = 0;
let charIndex = 0;
let deleting = false;

/* ================= TYPING ================= */
function typingEffect() {

    const currentText = texts[textIndex];

    if (!deleting) charIndex++;
    else charIndex--;

    const displayText = currentText.substring(0, charIndex);

    if (typingText) typingText.innerHTML = displayText;
    if (aboutTyping) aboutTyping.innerHTML = displayText;

    if (charIndex === currentText.length) {
        deleting = true;
        setTimeout(typingEffect, 1200);
        return;
    }

    if (charIndex === 0 && deleting) {
        deleting = false;
        textIndex = (textIndex + 1) % texts.length;
    }

    setTimeout(typingEffect, deleting ? 50 : 100);
}

typingEffect();

/* ================= ROTATE ================= */
function rotateCube(side) {

    switch (side) {
        case "front": currentY = 0; break;
        case "back": currentY = 180; break;
        case "right": currentY = -90; break;
        case "left": currentY = 90; break;
    }

    updateCube();
}

/* ================= UPDATE ================= */
function updateCube() {
    if (cube) {
        cube.style.transform =
        `translateZ(0) rotateY(${currentY}deg)`;
    }
}

/* ================= HOVER CONTROL ================= */
if (cube) {

    cube.addEventListener("mouseenter", () => {
        cube.style.transition = "transform 0.3s ease";
    });

    cube.addEventListener("mouseleave", () => {
        cube.style.transition = "transform 1.5s ease";
    });
}

