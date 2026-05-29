/**
 * Joice Brito - Massoterapia & Bem-Estar
 * Application Logic & Dynamic Interactions
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // STICKY HEADER & ACTIVE SCROLL LINKS
    // ==========================================================================
    const header = document.getElementById('mainHeader');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    const handleScroll = () => {
        // Add class to header when scrolled down
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active link highlighting on scroll
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // offset header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial run on load

    // ==========================================================================
    // MOBILE NAVIGATION MENU
    // ==========================================================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const allNavLinks = document.querySelectorAll('.nav-menu a');

    const toggleMobileMenu = () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
        document.body.classList.toggle('no-scroll');
    };

    const closeMobileMenu = () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('open');
        document.body.classList.remove('no-scroll');
    };

    menuToggle.addEventListener('click', toggleMobileMenu);

    allNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close menu if user clicks outside of it
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('open') && 
            !navMenu.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            closeMobileMenu();
        }
    });

    // ==========================================================================
    // SERVICES MODALS MANAGEMENT
    // ==========================================================================
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const closeModalBtns = document.querySelectorAll('.modal-close');
    const modals = document.querySelectorAll('.modal');
    const selectServiceField = document.getElementById('userServices');
    const modalBookBtns = document.querySelectorAll('.modal-book-btn');

    const openModal = (modalId) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.classList.add('no-scroll');
        }
    };

    const closeModal = (modal) => {
        modal.classList.remove('active');
        // Only remove no-scroll if mobile menu is not active
        if (!navMenu.classList.contains('open')) {
            document.body.classList.remove('no-scroll');
        }
    };

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            openModal(modalId);
        });
    });

    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            closeModal(modal);
        });
    });

    // Close on overlay click
    modals.forEach(modal => {
        const overlay = modal.querySelector('.modal-overlay');
        overlay.addEventListener('click', () => {
            closeModal(modal);
        });
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                if (modal.classList.contains('active')) {
                    closeModal(modal);
                }
            });
        }
    });

    // "Solicitar Orçamento" inside modal link action
    modalBookBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const serviceName = btn.getAttribute('data-service');
            
            // Set the service value in the contact form select dropdown
            if (selectServiceField && serviceName) {
                selectServiceField.value = serviceName;
            }
            
            // Close the active modal
            const activeModal = btn.closest('.modal');
            if (activeModal) {
                closeModal(activeModal);
            }
        });
    });

    // ==========================================================================
    // TESTIMONIALS SLIDER / CAROUSEL
    // ==========================================================================
    const track = document.getElementById('testimonialTrack');
    const slides = Array.from(track.children);
    const nextButton = document.getElementById('nextBtn');
    const prevButton = document.getElementById('prevBtn');
    const dotsNav = document.getElementById('sliderDots');
    
    let currentIndex = 0;
    let autoSlideInterval;

    // Create dot indicators dynamically
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Ir para depoimento ${index + 1}`);
        dotsNav.appendChild(dot);
    });

    const dots = Array.from(dotsNav.children);

    const updateSlider = (index) => {
        // Slide track
        track.style.transform = `translateX(-${index * 100}%)`;
        
        // Update dots
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        
        currentIndex = index;
    };

    const nextSlide = () => {
        let index = currentIndex + 1;
        if (index >= slides.length) index = 0;
        updateSlider(index);
    };

    const prevSlide = () => {
        let index = currentIndex - 1;
        if (index < 0) index = slides.length - 1;
        updateSlider(index);
    };

    nextButton.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
    });

    prevButton.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
    });

    // Dots click navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            updateSlider(index);
            resetAutoSlide();
        });
    });

    // Auto sliding setup
    const startAutoSlide = () => {
        autoSlideInterval = setInterval(nextSlide, 6000); // 6 seconds slide duration
    };

    const resetAutoSlide = () => {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    };

    startAutoSlide();

    // ==========================================================================
    // WHATSAPP RESERVATION FORM INTEGRATION
    // ==========================================================================
    const bookingForm = document.getElementById('bookingForm');
    
    // Set minimum date to today
    const dateInput = document.getElementById('userDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Retrieve form fields
        const name = document.getElementById('userName').value.trim();
        const phone = document.getElementById('userPhone').value.trim();
        const service = document.getElementById('userServices').value;
        const dateRaw = document.getElementById('userDate').value;
        const period = document.getElementById('userPeriod').value;
        const message = document.getElementById('userMessage').value.trim();

        // Validate required fields (HTML validation catches most, double check)
        if (!name || !phone || !service || !dateRaw || !period) {
            alert('Por favor, preencha todos os campos obrigatórios marcados com *.');
            return;
        }

        // Format Date to localized pt-BR style (DD/MM/AAAA)
        const dateParts = dateRaw.split('-');
        const formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;

        // Construct the elegant, structured text message
        let whatsappMessage = `Olá Joice! Gostaria de solicitar um agendamento sob orçamento.\n\n`;
        whatsappMessage += `📝 *Dados do Cliente:*\n`;
        whatsappMessage += `• *Nome:* ${name}\n`;
        whatsappMessage += `• *WhatsApp:* ${phone}\n\n`;
        whatsappMessage += `💆 *Detalhes da Consulta:*\n`;
        whatsappMessage += `• *Serviço:* ${service}\n`;
        whatsappMessage += `• *Data Desejada:* ${formattedDate}\n`;
        whatsappMessage += `• *Turno Preferencial:* ${period}\n`;
        
        if (message) {
            whatsappMessage += `\n💬 *Queixas ou Observações:*\n`;
            whatsappMessage += `"${message}"`;
        }

        // URL encode the message content
        const encodedMessage = encodeURIComponent(whatsappMessage);
        
        // Define professional's dynamic phone number (as provided by user comment)
        const waNumber = '5571999468210'; 

        // Generate the final WhatsApp link
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${waNumber}&text=${encodedMessage}`;

        // Redirect user to the generated WhatsApp API in a new browser tab
        window.open(whatsappUrl, '_blank');
        
        // Success feedback
        alert('Seu agendamento foi estruturado com sucesso! Agora você será redirecionada para o WhatsApp para enviar a mensagem diretamente para a Joice Brito.');
        
        // Reset the booking form
        bookingForm.reset();
    });

    // ==========================================================================
    // ENHANCED SCROLL ENTRANCE ANIMATIONS (Intersection Observer)
    // ==========================================================================
    const fadeElements = document.querySelectorAll('.fade-in, .fade-in-up');
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null, // viewport
            rootMargin: '0px',
            threshold: 0.15 // trigger when 15% of element is visible
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target); // Stop observing once animated
                }
            });
        }, observerOptions);

        fadeElements.forEach(el => {
            observer.observe(el);
        });
    } else {
        // Fallback for older browsers
        fadeElements.forEach(el => {
            el.classList.add('appear');
        });
    }

});
