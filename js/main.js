// ========================================
// SLOW BIG BLUE BUBBLE CURSOR (PREMIUM)
// ========================================

let lastBubbleTime = 0;

document.addEventListener("mousemove", (e) => {
    const now = Date.now();

    // Create bubble only every 120ms (SLOW spawn)
    if (now - lastBubbleTime < 120) return;
    lastBubbleTime = now;

    const container = document.getElementById("bubbleCursor");
    if (!container) return;

    const bubble = document.createElement("div");
    bubble.className = "cursor-bubble";

    // BIG bubbles (40px – 80px)
    const size = Math.random() * 40 + 40;
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";

    // Cursor position with slight randomness
    bubble.style.left =
        e.clientX - size / 2 + (Math.random() * 10 - 5) + "px";
    bubble.style.top =
        e.clientY - size / 2 + (Math.random() * 10 - 5) + "px";

    // Very slow floating animation
    const duration = Math.random() * 3 + 5; // 5–8 seconds
    bubble.style.animationDuration = duration + "s";

    container.appendChild(bubble);

    // Remove bubble after animation
    setTimeout(() => {
        bubble.remove();
    }, duration * 1000);
});
