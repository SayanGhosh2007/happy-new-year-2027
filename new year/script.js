
// New Year countdown (Indian Standard Time)
const newYear = new Date("2027-01-01T00:00:00+05:30").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = newYear - now;

    if (difference <= 0) {
        document.querySelector(".countdown-box").innerHTML =
            "<h2>🎉 HAPPY NEW YEAR 2027! 🎉</h2>";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// Surprise message
const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

surpriseBtn.addEventListener("click", function() {

    surprise.classList.toggle("hidden");

    if (surprise.classList.contains("hidden")) {
        surpriseBtn.textContent = "🎁 Open Your Special Surprise";
    } else {
        surpriseBtn.textContent = "💖 Close Surprise";
    }

});


// Fireworks animation
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createFirework(x, y) {

    const colors = [
        "#ff00cc",
        "#ffd700",
        "#00ffff",
        "#ff6600",
        "#ffffff"
    ];

    for (let i = 0; i < 55; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 80,
            color: colors[
                Math.floor(Math.random() * colors.length)
            ]
        });
    }
}

function animateFireworks() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life--;

        ctx.globalAlpha = Math.max(0, p.life / 80);
        ctx.fillStyle = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);
}

animateFireworks();

setInterval(() => {

    createFirework(
        Math.random() * canvas.width,
        Math.random() * canvas.height * 0.6
    );

}, 1000);
