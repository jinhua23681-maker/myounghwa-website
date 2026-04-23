// Bracelet Data
const products = [
    {
        id: 1,
        name: "Lumina Pastel Beaded",
        description: "부드러운 파스텔 톤의 유리 구슬로 엮어낸 데일리 팔찌입니다. 은은한 빛이 매력적입니다.",
        price: "₩35,000",
        image: "assets/bracelet1.png"
    },
    {
        id: 2,
        name: "Midnight Leather & Silver",
        description: "모던한 다크 가죽과 실버 장식의 조화. 세련된 룩에 포인트를 주는 프리미엄 디자인입니다.",
        price: "₩42,000",
        image: "assets/bracelet2.png"
    },
    {
        id: 3,
        name: "Amethyst & Rose Quartz",
        description: "자수정과 장미 수정 원석이 어우러져 신비로운 분위기를 연출합니다. 마음의 평화를 담았습니다.",
        price: "₩55,000",
        image: "assets/bracelet3.png"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Render Products dynamically
    const galleryContainer = document.getElementById('gallery-container');
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="price">${product.price}</div>
            </div>
        `;
        galleryContainer.appendChild(card);
    });

    // 2. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Animate hamburger to X (optional simple effect)
        hamburger.classList.toggle('toggle');
    });

    // 3. Scroll Animation (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve after animating to keep it visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        // Stagger animation delays for cards
        card.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(card);
    });

    // 4. Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 17, 21, 0.95)';
            navbar.style.padding = '1rem 5%';
        } else {
            navbar.style.background = 'rgba(15, 17, 21, 0.8)';
            navbar.style.padding = '1.5rem 5%';
        }
    });
});
