document.addEventListener('DOMContentLoaded', function() {
    const openBtn = document.getElementById('openDashboard');
    const closeBtn = document.getElementById('closeDashboard');
    const dashboard = document.getElementById('dashboard');

    if (!openBtn || !closeBtn || !dashboard) return;

    // Open Dashboard with Enhanced Animation
    openBtn.addEventListener('click', function() {
        dashboard.classList.remove('hidden');
        dashboard.classList.add('show');
        
        // Fade in dashboard
        gsap.fromTo(dashboard, 
            { opacity: 0 },
            { opacity: 1, duration: 0.4 }
        );

        // Animate modal with scale
        gsap.fromTo('.glass-modal-dark',
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
        );

        // Stagger card animations
        gsap.fromTo('.nav-card-container',
            { 
                opacity: 0,
                y: 60,
                scale: 0.5,
                rotateX: -90
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                rotateX: 0,
                duration: 0.6,
                stagger: {
                    amount: 0.8,
                    from: "center",
                    grid: "auto"
                },
                ease: 'back.out(1.7)'
            }
        );

        // Animate title
        gsap.fromTo('.glass-modal-dark h2',
            { y: -50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, delay: 0.2, ease: 'power3.out' }
        );

        // Animate subtitle
        gsap.fromTo('.glass-modal-dark p',
            { y: -30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, delay: 0.3, ease: 'power3.out' }
        );
    });

    // Close Dashboard with Animation
    closeBtn.addEventListener('click', function() {
        gsap.to('.nav-card-container', {
            opacity: 0,
            scale: 0.5,
            rotateY: 180,
            duration: 0.4,
            stagger: 0.05
        });

        gsap.to('.glass-modal-dark', {
            scale: 0.8,
            opacity: 0,
            duration: 0.3,
            delay: 0.2
        });

        gsap.to(dashboard, {
            opacity: 0,
            duration: 0.3,
            delay: 0.4,
            onComplete: () => {
                dashboard.classList.remove('show');
                dashboard.classList.add('hidden');
            }
        });
    });

    // Close on background click
    dashboard.addEventListener('click', function(e) {
        if (e.target === dashboard) {
            closeBtn.click();
        }
    });

    // Close on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && dashboard.classList.contains('show')) {
            closeBtn.click();
        }
    });

    // Add ripple effect on card click
    document.querySelectorAll('.nav-card').forEach(card => {
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            ripple.className = 'card-ripple';
            
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            card.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});