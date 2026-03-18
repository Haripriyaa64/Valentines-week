document.addEventListener('DOMContentLoaded', function () {

    const chocolateContainer = document.getElementById('chocolateContainer');
    const chocolateFull = document.getElementById('chocolateFull');
    const chocolateLeft = document.getElementById('chocolateLeft');
    const chocolateRight = document.getElementById('chocolateRight');
    const hiddenMessage = document.getElementById('hiddenMessage');
    const hintText = document.getElementById('hintText');
    const mergeTrigger = document.getElementById('mergeTrigger');

    if (!chocolateContainer) return;

    let isAnimating = false;
    let hasClicked = false;

    /* ======================
       SPLIT CHOCOLATE
    ======================= */
    chocolateContainer.addEventListener('click', function () {
        if (isAnimating || hasClicked) return;

        isAnimating = true;
        hasClicked = true;

        gsap.to(hintText, {
            opacity: 0,
            y: 20,
            duration: 0.3
        });

        const tl = gsap.timeline({
            onComplete: () => {
                isAnimating = false;
                hiddenMessage.style.pointerEvents = "auto";
            }
        });

        tl.to(chocolateFull, {
            scale: 1.1,
            duration: 0.2
        })
        .to(chocolateFull, {
            opacity: 0,
            duration: 0.1,
            onComplete: () => {
                chocolateLeft.style.opacity = 1;
                chocolateRight.style.opacity = 1;
            }
        })
        .to(chocolateLeft, {
            x: -150,
            rotation: -15,
            duration: 1,
            ease: 'power2.out'
        }, '-=0.1')
        .to(chocolateRight, {
            x: 150,
            rotation: 15,
            duration: 1,
            ease: 'power2.out'
        }, '<')
        .to(hiddenMessage, {
            opacity: 1,
            scale: 1.2,
            duration: 0.5,
            ease: 'back.out(1.7)'
        })
        .to(hiddenMessage, {
            rotation: 5,
            yoyo: true,
            repeat: 3,
            duration: 0.1
        })
        .to(hiddenMessage, {
            scale: 1,
            rotation: 0,
            duration: 0.3
        });
    });

    /* ======================
       MERGE CHOCOLATE
    ======================= */
    mergeTrigger.addEventListener("click", () => {
        if (isAnimating) return;
        isAnimating = true;

        const tl = gsap.timeline({
            onComplete: () => {
                isAnimating = false;
                hasClicked = false; // 🔥 RESET STATE
            }
        });

        tl.to(hiddenMessage, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
                hiddenMessage.style.pointerEvents = "none";
            }
        })
        .to(chocolateLeft, {
            x: 0,
            rotation: 0,
            opacity: 0,
            duration: 0.6,
            ease: "power2.inOut"
        }, "<")
        .to(chocolateRight, {
            x: 0,
            rotation: 0,
            opacity: 0,
            duration: 0.6,
            ease: "power2.inOut"
        }, "<")
        .to(chocolateFull, {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "power2.out"
        }, "-=0.2")
        .to(hintText, {
            opacity: 1,
            y: 0,
            duration: 0.3
        });
    });

    /* ======================
       HOVER EFFECT
    ======================= */
    chocolateContainer.addEventListener('mouseenter', () => {
        if (!hasClicked) {
            gsap.to(chocolateFull, {
                scale: 1.05,
                duration: 0.3
            });
        }
    });

    chocolateContainer.addEventListener('mouseleave', () => {
        if (!hasClicked) {
            gsap.to(chocolateFull, {
                scale: 1,
                duration: 0.3
            });
        }
    });

});
