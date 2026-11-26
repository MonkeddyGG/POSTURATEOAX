document.addEventListener('DOMContentLoaded', () => {
    // 1. Año dinámico en el Footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Menú Hamburguesa Móvil y Header Sticky
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.getElementById('header');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('open');
        });
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Filtro de Especialidades en Servicios
    const filterBtns = document.querySelectorAll('.filter-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            serviceCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === category) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // 4. Autoselección de Servicio desde las Tarjetas hacia el Cotizador
    const selectServiceBtns = document.querySelectorAll('.select-service-btn');
    const serviceSelect = document.getElementById('serviceSelect');
    const quoteSection = document.getElementById('cotizacion');

    selectServiceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const chosenService = btn.getAttribute('data-service');
            if (serviceSelect) {
                serviceSelect.value = chosenService;
                updateEstimatedPrice();
            }
            quoteSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // 5. Calculadora / Estimador en Tiempo Real
    const planFrequency = document.getElementById('planFrequency');
    const estimatedPrice = document.getElementById('estimatedPrice');

    function updateEstimatedPrice() {
        if (!serviceSelect || !planFrequency || !estimatedPrice) return;

        const selectedServiceOption = serviceSelect.options[serviceSelect.selectedIndex];
        const selectedFreqOption = planFrequency.options[planFrequency.selectedIndex];

        const basePrice = parseFloat(selectedServiceOption.getAttribute('data-price')) || 450;
        const multiplier = parseFloat(selectedFreqOption.getAttribute('data-multiplier')) || 1;

        const total = Math.round(basePrice * multiplier);
        estimatedPrice.textContent = `$${total.toLocaleString('es-MX')} MXN`;
    }

    if (serviceSelect && planFrequency) {
        serviceSelect.addEventListener('change', updateEstimatedPrice);
        planFrequency.addEventListener('change', updateEstimatedPrice);
        updateEstimatedPrice();
    }

    // 6. Envío del Formulario de Cotización (Prepara mensaje estructurado)
    const quoteForm = document.getElementById('quoteForm');
    const formFeedback = document.getElementById('formFeedback');

    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('clientName').value.trim();
            const phone = document.getElementById('clientPhone').value.trim();
            const service = serviceSelect.value;
            const frequency = planFrequency.value;
            const estimate = estimatedPrice.textContent;
            const notes = document.getElementById('clientNotes').value.trim();

            const message = `Hola *POSTURATE Oaxaca*, me gustaría solicitar información y agendar una cita:%0A%0A` +
                `• *Nombre:* ${name}%0A` +
                `• *Teléfono:* ${phone}%0A` +
                `• *Especialidad:* ${service}%0A` +
                `• *Modalidad:* ${frequency}%0A` +
                `• *Estimado web:* ${estimate}%0A` +
                (notes ? `• *Objetivo/Notas:* ${notes}` : '');

            formFeedback.textContent = '¡Solicitud preparada! Redirigiendo para conectar con POSTURATE Oaxaca...';

            // Nota: Reemplazar el número 529510000000 por el WhatsApp oficial de POSTURATE Oaxaca cuando esté disponible
            const whatsappUrl = `https://wa.me/529510000000?text=${message}`;
            window.open(whatsappUrl, '_blank', 'noopener');
        });
    }

    // 7. Lightbox Interactivo para la Galería
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const caption = item.getAttribute('data-caption');
            lightboxImg.src = img.src;
            lightboxCaption.textContent = caption;
            lightbox.classList.add('active');
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });
    }

    // 8. Animación Reveal al hacer Scroll
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(el => revealObserver.observe(el));
});