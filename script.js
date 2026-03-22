document.addEventListener('DOMContentLoaded', () => {
    
    const cursor = document.querySelector('.cursor');
    const img = document.querySelector('.parallax-img');

    // 1. Smooth Custom Cursor
    window.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // 2. Parallax Scrolling Effect
    window.addEventListener('scroll', () => {
        let offset = window.pageYOffset;
        img.style.transform = `translateY(${offset * 0.4}px)`;
    });

    // 3. Scroll Reveal Logic
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal, .stat-card').forEach(el => {
        observer.observe(el);
    });

    // 4. Hover effect for buttons
    const buttons = document.querySelectorAll('button, a');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => cursor.style.transform = 'scale(4)');
        btn.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
    });
});