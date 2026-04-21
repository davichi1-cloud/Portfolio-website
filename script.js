// Initialize Scroll Animations
AOS.init({
    duration: 800,
    once: true,
});

// Initialize Typing Effect
var typed = new Typed('#typed', {
    strings: [
        'Frontend Developer.', 
        'Backend Engineer.', 
        'Technical Educator.', 
        'Problem Solver.'
    ],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true,
    cursorChar: '_',
});
