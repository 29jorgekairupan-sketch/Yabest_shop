document.addEventListener('DOMContentLoaded', () => {
    // 1. Product Alert Interactivity
    const cartButtons = document.querySelectorAll('.add-to-cart-btn');

    cartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productName = event.target.getAttribute('data-product');
            alert(`"${productName}" has been successfully added to your cart!`);
        });
    });

    // 2. Simple Scroll Animation for Sections (Optional Enhancement)
    const sections = document.querySelectorAll('section');
    const options = {
        root: null, // relative to the viewport
        threshold: 0.1, // 10% of the item must be visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                observer.unobserve(entry.target);
            }
        });
    }, options);

    sections.forEach(section => {
        // Initial state for animation
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        observer.observe(section);
    });
});