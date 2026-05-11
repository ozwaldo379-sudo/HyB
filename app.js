document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // WhatsApp Configuration
    const whatsappNumber = '521XXXXXXXXXX'; 
    const whatsappLinks = [
        { id: 'nav-whatsapp-btn', message: 'Hola, me gustaría contactar con un asesor de Farma Medic.' },
        { id: 'hero-whatsapp-btn', message: 'Hola, me interesa recibir una cotización de insumos médicos B2B.' },
        { id: 'footer-whatsapp-btn', message: 'Hola Hugo y Blanca, me gustaría optimizar mi abastecimiento médico con Farma Medic.' }
    ];

    whatsappLinks.forEach(linkInfo => {
        const btn = document.getElementById(linkInfo.id);
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const encodedMessage = encodeURIComponent(linkInfo.message);
                const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;
                window.open(whatsappUrl, '_blank');
            });
        }
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Magic Card Hover (Design Spells)
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `translateY(-15px) scale(1.03) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
});
