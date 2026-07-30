document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach((button) => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-2px)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = '';
        });
    });

    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        heroTitle.textContent = 'Build faster, smarter, and more confidently.';
    }
});
