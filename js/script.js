// Menu mobile
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // Animation du bouton menu
            const spans = this.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
        });
    }

    // Fermer le menu au clic sur un lien
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Highlight du lien actif
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Animation au scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.card, .service-item');
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight;
            if(elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initialisation des animations
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();
});

//ENVOIE DE FORMULAIRE DE CONTACT
       document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const name = this.name.value.trim();
            const email = this.email.value.trim();
            const subject = this.subject.value;
            const message = this.message.value.trim();
            const phone = this.phone.value.trim();
            const consent = this.querySelector('input[type="checkbox"]').checked;

            if(!name || !email || !subject || !message || !consent) {
                alert('Veuillez remplir tous les champs obligatoires et accepter le traitement des données.');
                return;
            }
            //envoie automatique de message via whatsapp
            const whatsappMessage = `Bonjour, je m'appelle ${name}.\n\nSujet: ${subject}\n\nMessage:\n${message}\n\nTéléphone: ${phone}`;
            const whatsappURL = `https://wa.me/33123456789?text=${encodeURIComponent(whatsappMessage)}`;
            window.open(whatsappURL, '_blank');
            this.reset();
        });