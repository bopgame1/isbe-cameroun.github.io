// Menu mobile toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // Fermer le menu quand on clique sur un lien
    const navLinksItems = document.querySelectorAll('.nav-links a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });
});

// WhatsApp Flottant Intelligent
document.addEventListener('DOMContentLoaded', function() {
    const whatsappButton = document.getElementById('whatsappButton');
    let expanded = false;
    
    if (whatsappButton) {
        // Expansion au survol
        whatsappButton.addEventListener('mouseenter', function() {
            this.classList.add('expanded');
            expanded = true;
        });
        
        whatsappButton.addEventListener('mouseleave', function() {
            // Garder expanded sur mobile, réduire sur desktop
            if (window.innerWidth > 768) {
                this.classList.remove('expanded');
                expanded = false;
            }
        });
        
        // Adapter pour mobile
        function handleResize() {
            if (window.innerWidth <= 768) {
                whatsappButton.classList.add('expanded');
                expanded = true;
            } else if (!expanded) {
                whatsappButton.classList.remove('expanded');
            }
        }
        
        // Au chargement
        handleResize();
        window.addEventListener('resize', handleResize);
        
        // Message personnalisé selon la page
       function updateWhatsAppMessage() {
		const page = window.location.pathname.split('/').pop() || 'index.html';
		let baseMessage = "Bonjour ISBE,\n\nJe vous contacte depuis votre site web.\n\n";
    
		switch(page) {
        case 'produits.html':
            baseMessage += "📋 Je suis intéressé par vos équipements biomédicaux.\n🔍 Pouvez-vous m'envoyer le catalogue complet ?\n💰 Merci de me faire un devis personnalisé.";
            break;
        case 'services.html':
            baseMessage += "🛠️ J'ai besoin de vos services de maintenance biomédicale.\n⚡ Urgence : [Précisez si urgent]\n🏥 Établissement : [Nom de votre structure]";
            break;
        case 'about.html':
            baseMessage += "🤝 Je souhaite en savoir plus sur vos services.\n💼 Partenariat potentiel ?\n📞 Merci de me recontacter.";
            break;
        case 'contact.html':
            baseMessage += "📞 Je viens de consulter votre page contact.\n💬 Préférence de contact : WhatsApp/Téléphone/Email";
            break;
        default:
            baseMessage += "🏥 Je suis intéressé par vos équipements biomédicaux.\n📋 Besoin : [Décrivez votre besoin]\n📍 Localisation : [Votre ville]";
		}
    
		baseMessage += "\n\nCordialement,";
    
		const encodedMessage = encodeURIComponent(baseMessage);
		whatsappButton.href = `https://wa.me/237675047450?text=${encodedMessage}`;
	}
        
        updateWhatsAppMessage();
    }
});