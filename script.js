// script.js

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Empêche l'envoi par défaut du formulaire

            // Récupération des valeurs des champs
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Simple validation côté client
            if (name === '' || email === '' || message === '') {
                formMessage.textContent = 'Veuillez remplir tous les champs du formulaire.';
                formMessage.classList.remove('text-success');
                formMessage.classList.add('text-danger');
                return; // Arrête l'exécution si les champs sont vides
            }

            // Validation simple de l'email (peut être améliorée avec une regex)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                formMessage.textContent = 'Veuillez entrer une adresse email valide.';
                formMessage.classList.remove('text-success');
                formMessage.classList.add('text-danger');
                return;
            }

            // Simule l'envoi du formulaire
            // En environnement réel, vous feriez ici une requête AJAX (fetch API ou XMLHttpRequest)
            // vers un serveur pour envoyer les données.
            console.log('Formulaire soumis avec les données:', { name, email, message });

            // Afficher un message de succès
            formMessage.textContent = 'Votre message a été envoyé avec succès ! Je vous répondrai très bientôt.';
            formMessage.classList.remove('text-danger');
            formMessage.classList.add('text-success');

            // Réinitialise le formulaire après un court délai
            setTimeout(() => {
                contactForm.reset();
                formMessage.textContent = ''; // Efface le message
            }, 3000); // Efface le message après 3 secondes
        });
    }

    // Smooth scrolling pour les liens de navigation (utilise data-bs-scrollspy pour Bootstrap 5)
    // Pas besoin de script JS supplémentaire si vous utilisez Bootstrap 5 Scrollspy sur le body
    // et data-bs-target sur la navbar. Cependant, ce script reste utile pour les cas de fallback
    // ou si vous voulez un comportement personnalisé.
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Vérifie si le lien n'est pas un lien externe ou un lien vide
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault(); // Empêche le comportement par défaut du lien

                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - (document.querySelector('.navbar')?.offsetHeight || 0), // Ajuste pour la hauteur de la navbar fixe
                        behavior: 'smooth'
                    });
                }
                // Optionnel: Fermer le menu burger sur mobile après un clic
                const navbarToggler = document.querySelector('.navbar-toggler');
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarToggler && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });
                    bsCollapse.hide();
                }
            }
        });
    });
});