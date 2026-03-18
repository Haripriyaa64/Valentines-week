// ========================================
// FLOATING EMOJI SYSTEM (ENHANCED & SLOW)
// ========================================

function initFloatingEmojis(
    emojiArray,
    initialCount = 20,
    spawnInterval = 3500 // slower spawn
) {
    const container = document.getElementById("floatingContainer");

    if (!container) {
        console.error("floatingContainer not found");
        return;
    }

    function createEmoji() {
        const emoji = document.createElement("div");

        const symbol = emojiArray[Math.floor(Math.random() * emojiArray.length)];
        emoji.textContent = symbol;
        emoji.className = "floating-emoji";

        // Full width spawn
        emoji.style.left = Math.random() * 100 + "vw";

        // VERY SMALL SIZE
        emoji.style.fontSize = (0.8 + Math.random() * 0.6) + "rem";

        // Start state (BOTTOM)
        emoji.style.bottom = "-10vh";
        emoji.style.opacity = "0";
        emoji.style.filter = "blur(4px) hue-rotate(200deg) brightness(1.1)";

        container.appendChild(emoji);

        const duration = 22 + Math.random() * 12; // VERY SLOW (22–34s)
        let startTime = null;

        function animate(time) {
            if (!startTime) startTime = time;
            const progress = (time - startTime) / (duration * 1000);

            if (progress >= 1) {
                emoji.remove();
                return;
            }

            // Move upward
            emoji.style.bottom = progress * 120 + "vh";

            // ===== COLOR + BLUR TRANSITIONS =====
            if (progress < 0.25) {
                // Bottom → blue + blur
                emoji.style.opacity = "0.5";
                emoji.style.filter =
                    "blur(3px) hue-rotate(210deg) brightness(1.1)";
            } 
            else if (progress < 0.65) {
                // Middle → normal
                emoji.style.opacity = "0.9";
                emoji.style.filter = "blur(0px)";
            } 
            else {
                // Top (above slogan) → blackish
                emoji.style.opacity = "0.6";
                emoji.style.filter =
                    "grayscale(100%) brightness(0.35)";
            }

            requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
    }

    // Initial load
    for (let i = 0; i < initialCount; i++) {
        setTimeout(createEmoji, i * 300);
    }

    // Continuous slow flow
    setInterval(createEmoji, spawnInterval);
}
