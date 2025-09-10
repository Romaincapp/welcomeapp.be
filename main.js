// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // NAVIGATION INTELLIGENTE (HIDE/SHOW)
    // ========================================
    
    let lastScrollTop = 0;
    const nav = document.querySelector('.nav');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Cacher la nav quand on scroll vers le bas, la montrer quand on remonte
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // ========================================
    // ANIMATIONS D'ENTRÉE AU SCROLL
    // ========================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observer tous les éléments avec la classe fade-in
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // ========================================
    // EFFETS HOVER SUBTILS SUR LES BOUTONS
    // ========================================
    
    document.querySelectorAll('.cta-primary, .nav-cta').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-1px)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0)';
        });
    });

    // ========================================
    // OPTIMISATION PERFORMANCE VIDEO
    // ========================================
    
    const demoVideo = document.querySelector('.demo-video');
    
    if (demoVideo) {
        // Réduire la qualité sur mobile pour les performances
        if (window.innerWidth < 768) {
            demoVideo.style.filter = 'blur(0.5px)'; // Léger flou pour masquer la baisse de qualité
        }
        
        // Pause la vidéo si elle n'est pas visible (économie de batterie)
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    demoVideo.play();
                } else {
                    demoVideo.pause();
                }
            });
        }, { threshold: 0.1 });
        
        videoObserver.observe(demoVideo);
    }

    // ========================================
    // GESTION DES ERREURS VIDEO
    // ========================================
    
    if (demoVideo) {
        demoVideo.addEventListener('error', () => {
            console.log('Erreur lors du chargement de la vidéo');
            // Optionnel : remplacer par une image statique en cas d'erreur
            // demoVideo.style.display = 'none';
        });
    }

    // ========================================
    // SMOOTH SCROLL POUR LES LIENS INTERNES
    // ========================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========================================
    // PRÉCHARGEMENT INTELLIGENT
    // ========================================
    
    // Précharger les ressources importantes quand l'utilisateur survole les CTAs
    document.querySelectorAll('.cta-primary, .nav-cta').forEach(cta => {
        cta.addEventListener('mouseenter', () => {
            // Précharger la page de destination
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.href = cta.href;
            document.head.appendChild(link);
        });
    });

    // ========================================
    // ANALYTICS - TRACKING DES INTERACTIONS
    // ========================================
    
    // Tracker les clics sur les CTAs (adaptez selon votre solution analytics)
    document.querySelectorAll('.cta-primary').forEach(cta => {
        cta.addEventListener('click', () => {
            // Google Analytics 4 exemple
            if (typeof gtag !== 'undefined') {
                gtag('event', 'cta_click', {
                    'event_category': 'engagement',
                    'event_label': 'hero_cta_primary'
                });
            }
            
            // Facebook Pixel exemple
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead');
            }
            
            console.log('CTA Principal cliqué - Hero Section');
        });
    });

    // Tracker le scroll engagement
    let scrollTracked = false;
    window.addEventListener('scroll', () => {
        if (!scrollTracked && window.scrollY > window.innerHeight * 0.5) {
            scrollTracked = true;
            
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_engagement', {
                    'event_category': 'engagement',
                    'event_label': 'hero_50_percent'
                });
            }
            
            console.log('Utilisateur engagé - 50% de scroll');
        }
    });

    // ========================================
    // OPTIMISATIONS MOBILE
    // ========================================
    
    // Désactiver les animations sur les appareils à faible performance
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        document.querySelectorAll('.floating-badge').forEach(badge => {
            badge.style.animation = 'none';
        });
    }

    // Optimiser la fréquence de scroll sur mobile
    let ticking = false;
    
    function updateOnScroll() {
        // Logique de scroll optimisée
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    }
    
    // Remplacer certains event listeners scroll par cette version optimisée si nécessaire
    
    console.log('🚀 WelcomeBook Header loaded successfully');
});// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {

    // ===============================
    // GESTION DU CAROUSEL PRINCIPAL
    // ===============================
    
    // Ne s'exécute que sur mobile
    if (window.innerWidth <= 768) {
        const container = document.querySelector('.carousel-container');
        const cards = document.querySelectorAll('.carousel-card');
        const dots = document.querySelectorAll('.dot');

        function updateDots() {
            const index = Math.round(container.scrollLeft / (cards[0].offsetWidth + 15));
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        if (container && cards.length && dots.length) {
            container.addEventListener('scroll', updateDots);

            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    const cardWidth = cards[0].offsetWidth + 15;
                    container.scrollTo({
                        left: index * cardWidth,
                        behavior: 'smooth'
                    });
                });
            });
        }
    }

    // ========================================
    // GESTION DU SWIPE INDICATOR (CAROUSEL)
    // ========================================
    
    const container = document.querySelector('.carousel-container');
    const cards = document.querySelectorAll('.carousel-card');
    const indicator = document.querySelector('.swipe-indicator-content');
    let startX;
    let currentCardIndex = 0;

    if (indicator && container && cards.length) {
        // Fonction pour obtenir la largeur d'une carte
        function getCardWidth() {
            return cards[0].offsetWidth + parseInt(getComputedStyle(cards[0]).marginRight);
        }

        // Fonction pour aller à une carte spécifique
        function goToCard(index) {
            currentCardIndex = Math.max(0, Math.min(index, cards.length - 1));
            const scrollPosition = currentCardIndex * getCardWidth();
            container.scrollTo({
                left: scrollPosition,
                behavior: 'smooth'
            });
            updateDots();
        }

        // Gestion du swipe sur l'indicateur
        indicator.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            indicator.style.transition = 'transform 0.1s';
        });

        indicator.addEventListener('touchmove', (e) => {
            if (!startX) return;
            
            const currentX = e.touches[0].clientX;
            const diff = startX - currentX;
            const swipeThreshold = 50;

            if (diff > 10) {
                indicator.classList.add('swiping-left');
                indicator.classList.remove('swiping-right');
            } else if (diff < -10) {
                indicator.classList.add('swiping-right');
                indicator.classList.remove('swiping-left');
            }
        });

        indicator.addEventListener('touchend', (e) => {
            const currentX = e.changedTouches[0].clientX;
            const diff = startX - currentX;
            const swipeThreshold = 50;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0 && currentCardIndex < cards.length - 1) {
                    goToCard(currentCardIndex + 1);
                } else if (diff < 0 && currentCardIndex > 0) {
                    goToCard(currentCardIndex - 1);
                }
            }

            indicator.classList.remove('swiping-left', 'swiping-right');
            startX = null;
        });

        // Mise à jour des points
        function updateDots() {
            const dots = document.querySelectorAll('.dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentCardIndex);
            });
        }

        updateDots();
    }

    // ========================================
    // GESTION DU BOUTON FLOTTANT
    // ========================================
    
    const createBtn = document.querySelector('.floating-create-btn');
    let hasScrolled = false;

    if (createBtn) {
        function checkScroll() {
            if (window.scrollY > 100 && !hasScrolled) {
                createBtn.classList.add('visible');
                hasScrolled = true;
            } else if (window.scrollY <= 100 && hasScrolled) {
                createBtn.classList.remove('visible');
                hasScrolled = false;
            }
        }

        window.addEventListener('scroll', checkScroll);
        checkScroll();
    }

    // ========================================
    // GESTION DU SÉLECTEUR DE COULEURS
    // ========================================
    
    // Cette fonction convertit une couleur hex en valeurs RGB séparées
    function hexToRgb(hex) {
        hex = hex.replace('#', '');
        let r = parseInt(hex.substring(0, 2), 16);
        let g = parseInt(hex.substring(2, 4), 16);
        let b = parseInt(hex.substring(4, 6), 16);
        return [r, g, b];
    }

    const colorButtons = document.querySelectorAll('.color-btn');
    
    if (colorButtons.length) {
        function changeColor(color, colorName) {
            // Mettre à jour les éléments colorés
            document.querySelectorAll('.color-element').forEach(el => {
                el.style.backgroundColor = color;
            });
            
            // Mettre à jour les textes colorés
            document.querySelectorAll('.color-text').forEach(el => {
                el.style.color = color;
            });
            
            // Mettre à jour le texte de la couleur sélectionnée
            const selectedColorElement = document.querySelector('.selected-color');
            if (selectedColorElement) {
                selectedColorElement.textContent = 'Thème sélectionné : ' + colorName;
            }
            
            // Mettre à jour la classe active des boutons
            colorButtons.forEach(btn => {
                btn.classList.remove('active');
                if(btn.dataset.color === color) {
                    btn.classList.add('active');
                }
            });
            
            updateMapColors(color);
            updateMapMarkers(color);
        }
        
        function updateMapColors(color) {
            document.documentElement.style.setProperty('--main-color', color);
        }
        
        function updateMapMarkers(color) {
            const rgb = hexToRgb(color);
            document.documentElement.style.setProperty('--main-color-rgb', `${rgb[0]}, ${rgb[1]}, ${rgb[2]}`);
        }
        
        // Ajouter les événements click aux boutons
        colorButtons.forEach(button => {
            button.addEventListener('click', function() {
                const color = this.dataset.color;
                const name = this.dataset.name;
                changeColor(color, name);
            });
        });
        
        // Initialiser avec la couleur actuelle
        const activeColorBtn = document.querySelector('.color-btn.active');
        if (activeColorBtn) {
            const initialColor = activeColorBtn.dataset.color;
            const initialName = activeColorBtn.dataset.name;
            changeColor(initialColor, initialName);
        }
    }

    // ========================================
    // CALCULATEUR DE GAIN DE TEMPS
    // ========================================
    
    const curseur = document.getElementById('nb-locations');
    const valeurCurseur = document.querySelector('.valeur-curseur');
    const progression = document.querySelector('.progression');
    const boutonWelcomebook = document.getElementById('creer-welcomebook');
    const boutonCalculer = document.querySelector('.cta-btn');

    if (curseur && valeurCurseur && progression) {
        // Initialiser à 50
        curseur.value = 50;
        valeurCurseur.textContent = 50;
        progression.style.width = (50 / 350 * 100) + '%';

        // Fonction pour ajuster la valeur (globale pour onclick)
        window.ajusterValeur = function(delta) {
            const newValue = Math.min(Math.max(parseInt(curseur.value) + delta, 1), 350);
            curseur.value = newValue;
            valeurCurseur.textContent = newValue;
            progression.style.width = (newValue / 350 * 100) + '%';
            
            if (boutonCalculer) {
                boutonCalculer.classList.remove('animate-pulse');
            }
        };

        curseur.addEventListener('input', (e) => {
            valeurCurseur.textContent = e.target.value;
            progression.style.width = (e.target.value / 350 * 100) + '%';
            
            if (boutonCalculer) {
                boutonCalculer.classList.remove('animate-pulse');
            }
        });

        // Fonction pour calculer le gain de temps (globale pour onclick)
        window.calculerGainTemps = function() {
            const nbLocations = parseInt(curseur.value);
            const tempsCommunication = 30; // 30 minutes par location
            const gainTemps = tempsCommunication / 60 * nbLocations;
            
            // Conversion en jours et semaines
            const heuresParJour = 7.2; // 7h12 en décimal
            const heuresParSemaine = 36;
            
            const semaines = Math.floor(gainTemps / heuresParSemaine);
            const joursRestants = Math.floor((gainTemps % heuresParSemaine) / heuresParJour);
            const heuresRestantes = Math.round((gainTemps % heuresParJour) * 10) / 10;

            let message = '';
            if (gainTemps < heuresParJour) {
                message = `Vous économiserez <strong>${heuresRestantes} heures</strong> de travail par an !`;
            } else if (gainTemps < heuresParSemaine) {
                message = `l'équivalent de <strong>${Math.floor(gainTemps / heuresParJour)} jours</strong> de travail !`;
            } else {
                message = `l'équivalent de <strong>${semaines} semaine${semaines > 1 ? 's' : ''}</strong>`;
                if (joursRestants > 0) {
                    message += ` et <strong>${joursRestants} jour${joursRestants > 1 ? 's' : ''}</strong>`;
                }
                message += ' de travail !';
            }

            const resultat = document.getElementById('resultat');
            if (resultat) {
                resultat.innerHTML = `Avec vos <strong>${nbLocations}</strong> réservations annuelles,<br>vous économiserez ${message}`;
                resultat.classList.add('visible');
            }
            
            if (boutonWelcomebook) {
                boutonWelcomebook.style.display = 'block';
            }
            
            if (boutonCalculer) {
                boutonCalculer.classList.remove('animate-pulse');
            }
        };

        // Tooltip pour le curseur
        const tooltip = document.querySelector('.tooltip');
        if (tooltip) {
            curseur.addEventListener('mousemove', (e) => {
                const rect = curseur.getBoundingClientRect();
                const percent = (e.clientX - rect.left) / rect.width;
                const value = Math.round(percent * (curseur.max - curseur.min) + parseInt(curseur.min));
                tooltip.textContent = `${value} réservations`;
            });
        }
    }

    // ========================================
    // RÉVÉLATION INTERACTIVE DU SMARTPHONE
    // ========================================
    
    const revealButton = document.getElementById('reveal-button');
    const smartphone = document.querySelector('.smartphone');
    const smartphoneWrapper = document.querySelector('.smartphone-wrapper');
    const confettiContainer = document.querySelector('.confetti-container');
    let clickCount = 0;
    const TOTAL_CLICKS = 20;

    if (revealButton && smartphone && smartphoneWrapper && confettiContainer) {
        function updateSmartphoneHeight() {
            if (clickCount > 0) {
                const smartphoneHeight = smartphone.offsetHeight;
                const progress = clickCount / TOTAL_CLICKS;
                smartphoneWrapper.style.height = `${smartphoneHeight * progress}px`;
            }
        }

        function createConfetti() {
            const colors = ['#FF1461', '#18FF92', '#5A87FF', '#FBF38C'];
            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti');
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animation = `confettiFall ${1 + Math.random() * 2}s linear forwards`;
                confettiContainer.appendChild(confetti);
                
                setTimeout(() => confetti.remove(), 3000);
            }
        }

        revealButton.addEventListener('click', () => {
            clickCount++;
            const progress = clickCount / TOTAL_CLICKS;
            
            smartphone.style.opacity = progress;
            smartphone.style.transform = `translateY(${20 * (1 - progress)}px)`;
            
            updateSmartphoneHeight();

            if (clickCount < TOTAL_CLICKS) {
                revealButton.textContent = `Plus que ${TOTAL_CLICKS - clickCount} tapotements ✨`;
            } 
            
            if (clickCount === TOTAL_CLICKS) {
                createConfetti();
                smartphone.classList.add('celebration');
                
                const finalLink = document.createElement('a');
                finalLink.href = 'https://createur-de-welcomebook.glide.page';
                finalLink.className = 'cta-button';
                finalLink.style.background = '#10B981';
                finalLink.textContent = '🎉 Créer mon welcomebook 🎉';
                finalLink.style.animation = 'buttonAppear 0.8s ease-out';
                
                revealButton.parentNode.replaceChild(finalLink, revealButton);
            }
        });
    }

    // ========================================
    // GESTION DES TÉMOIGNAGES
    // ========================================
    
    const testimonialContainer = document.querySelector('.testimonial-container');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const indicatorsContainer = document.querySelector('.nav-indicators');
    
    if (testimonialContainer && testimonialCards.length && indicatorsContainer) {
        let currentIndex = 0;
        let isMobile = window.innerWidth < 768;
        let autoplayInterval;
        
        // Créer les indicateurs
        testimonialCards.forEach((_, index) => {
            const indicator = document.createElement('div');
            indicator.classList.add('indicator');
            if (index === 0) indicator.classList.add('active');
            
            indicator.addEventListener('click', () => {
                goToSlide(index);
                resetAutoplay();
            });
            
            indicatorsContainer.appendChild(indicator);
        });
        
        const indicators = document.querySelectorAll('.indicator');
        
        // Gestion du swipe sur mobile
        let touchStartX = 0;
        let touchEndX = 0;
        
        testimonialContainer.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        testimonialContainer.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
        
        function handleSwipe() {
            const diffX = touchStartX - touchEndX;
            if (Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    goToNext();
                } else {
                    goToPrev();
                }
                resetAutoplay();
            }
        }
        
        function goToSlide(index) {
            if (isMobile) {
                const card = testimonialCards[index];
                const containerRect = testimonialContainer.getBoundingClientRect();
                const cardRect = card.getBoundingClientRect();
                const offset = cardRect.left - containerRect.left;
                
                testimonialContainer.scrollTo({
                    left: testimonialContainer.scrollLeft + offset,
                    behavior: 'smooth'
                });
            } else {
                currentIndex = index;
                updateCardVisibility();
            }
            
            indicators.forEach((ind, i) => {
                ind.classList.toggle('active', i === index);
            });
        }
        
        function goToNext() {
            currentIndex = (currentIndex + 1) % testimonialCards.length;
            goToSlide(currentIndex);
        }
        
        function goToPrev() {
            currentIndex = (currentIndex - 1 + testimonialCards.length) % testimonialCards.length;
            goToSlide(currentIndex);
        }
        
        function updateCardVisibility() {
            if (!isMobile) {
                testimonialCards.forEach((card, index) => {
                    if (window.innerWidth >= 1024) {
                        card.style.display = (index >= currentIndex && index < currentIndex + 3) ? 'flex' : 'none';
                    } else {
                        card.style.display = (index >= currentIndex && index < currentIndex + 2) ? 'flex' : 'none';
                    }
                });
            }
        }
        
        function startAutoplay() {
            autoplayInterval = setInterval(goToNext, 5000);
        }
        
        function stopAutoplay() {
            clearInterval(autoplayInterval);
        }
        
        function resetAutoplay() {
            stopAutoplay();
            startAutoplay();
        }
        
        window.addEventListener('resize', () => {
            isMobile = window.innerWidth < 768;
            updateCardVisibility();
        });
        
        testimonialContainer.addEventListener('mouseenter', stopAutoplay);
        testimonialContainer.addEventListener('mouseleave', startAutoplay);
        
        updateCardVisibility();
        startAutoplay();
        
        // Gestion du scroll sur mobile pour l'indicateur actif
        if (isMobile) {
            const observerOptions = {
                root: testimonialContainer,
                threshold: 0.6
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const index = Array.from(testimonialCards).indexOf(entry.target);
                        indicators.forEach((ind, i) => {
                            ind.classList.toggle('active', i === index);
                        });
                        currentIndex = index;
                    }
                });
            }, observerOptions);
            
            testimonialCards.forEach(card => observer.observe(card));
        }
    }

    // ========================================
    // ANIMATION DE RÉVÉLATION AU SCROLL
    // ========================================
    
    function handleRevealOnScroll() {
        const items = document.querySelectorAll(".reveal-item");
        items.forEach(item => {
            const rect = item.getBoundingClientRect();
            const triggerPoint = window.innerHeight * 0.8;

            if (rect.top < triggerPoint) {
                item.classList.add("visible");
            }
        });
    }

    document.addEventListener("scroll", handleRevealOnScroll);

    // ========================================
    // ACCORDÉON
    // ========================================
    
    window.toggleAccordion = function(element) {
        const content = element.nextElementSibling;
        if (content) {
            content.style.display = content.style.display === 'block' ? 'none' : 'block';
        }
    };

    // ========================================
    // BOUTON FLOTTANT ABSOLU (SCROLL)
    // ========================================
    
    const absoluteBtn = document.querySelector('.absolute-create-btn');
    
    if (absoluteBtn) {
        let rafId;
        let lastScrollTime = 0;
        const scrollThreshold = 16; // ~60fps
        
        function onScroll() {
            const now = performance.now();
            if (now - lastScrollTime < scrollThreshold) return;
            
            lastScrollTime = now;
            rafId = requestAnimationFrame(() => {
                const scrolled = window.scrollY > 100;
                absoluteBtn.style.transform = scrolled ? 'translateY(0)' : 'translateY(150%)';
                absoluteBtn.style.opacity = scrolled ? '1' : '0';
            });
        }
        
        function cleanup() {
            if (rafId) {
                cancelAnimationFrame(rafId);
            }
            window.removeEventListener('scroll', onScroll);
        }
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        onScroll();
                    }
                });
            });
            observer.observe(document.documentElement);
        }
        
        window.addEventListener('scroll', onScroll, { passive: true });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                cleanup();
            } else {
                window.addEventListener('scroll', onScroll, { passive: true });
            }
        });
        
        window.addEventListener('unload', cleanup);
    }

    // ========================================
    // FORMULAIRE NEWSLETTER
    // ========================================
    
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('emailInput').value;
            const form = this;
            
            // Création et soumission d'un formulaire caché
            const hiddenForm = document.createElement('form');
            hiddenForm.action = 'https://weclomebook.us8.list-manage.com/subscribe/post?u=42adf31d191d0d860132c8a8b&amp;id=836d939aaa';
            hiddenForm.method = 'post';
            hiddenForm.target = 'hidden_iframe';
            hiddenForm.style.display = 'none';

            const emailInput = document.createElement('input');
            emailInput.type = 'email';
            emailInput.name = 'EMAIL';
            emailInput.value = email;

            const botInput = document.createElement('input');
            botInput.type = 'text';
            botInput.name = 'b_42adf31d191d0d860132c8a8b_836d939aaa';
            botInput.tabindex = '-1';
            botInput.value = '';
            botInput.style.position = 'absolute';
            botInput.style.left = '-5000px';

            hiddenForm.appendChild(emailInput);
            hiddenForm.appendChild(botInput);
            document.body.appendChild(hiddenForm);

            // Création d'un iframe caché pour la soumission
            const iframe = document.createElement('iframe');
            iframe.name = 'hidden_iframe';
            iframe.style.display = 'none';
            document.body.appendChild(iframe);

            // Soumission du formulaire et affichage du message
            hiddenForm.submit();
            
            // Cache le formulaire et affiche le message de confirmation
            form.style.display = 'none';
            const confirmationMessage = document.getElementById('confirmationMessage');
            if (confirmationMessage) {
                confirmationMessage.style.display = 'block';
            }
            
            // Nettoyage des éléments créés
            setTimeout(() => {
                document.body.removeChild(hiddenForm);
                document.body.removeChild(iframe);
            }, 1000);
        });
    }

    // ========================================
    // FORMULAIRE GUIDE
    // ========================================
    
    const guideForm = document.getElementById('guideForm');
    
    if (guideForm) {
        guideForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const form = this;
            
            // Cache le formulaire et affiche le message de confirmation
            form.style.display = 'none';
            const guideConfirmation = document.getElementById('guideConfirmation');
            if (guideConfirmation) {
                guideConfirmation.style.display = 'block';
            }
            
            // REMPLACER CETTE URL par l'URL de votre PDF quand vous l'aurez
            const pdfUrl = '/chemin/vers/votre/guide.pdf';
            
            // Déclenche le téléchargement
            window.location.href = pdfUrl;
        });
    }

    // ========================================
    // QUIZ MODAL
    // ========================================
    
    let quizShown = false;

    const questions = [
        "Gérez-vous une location courte durée ou une maison d'hôtes ?",
        "Il y a une version gratuite sans limite dans le temps, c'est trop cool non ?",
        "Souhaitez-vous optimiser le temps passé à accueillir vos voyageurs ?",
        "Devez-vous souvent répéter les mêmes choses par message ?",
        "Avez-vous l'impression que vos voyageurs ne lisent pas votre annonce avant de poser leurs questions?"
    ];

    let currentQuestion = 0;
    let score = 0;

    const modal = document.getElementById('quizModal');
    const questionText = document.querySelector('.question-text');
    const questionContainer = document.querySelector('.question-container');
    const resultContainer = document.querySelector('.result-container');
    const yesBtn = document.querySelector('.yes-btn');
    const noBtn = document.querySelector('.no-btn');
    const progressBar = document.querySelector('.progress');
    const closeBtn = document.querySelector('.close-btn');

    if (modal && questionText && questionContainer && resultContainer && yesBtn && noBtn && progressBar && closeBtn) {
        function showQuiz() {
            modal.style.display = 'flex';
            setTimeout(() => {
                modal.classList.add('active');
                modal.querySelector('.quiz-modal').classList.add('active');
            }, 10);
            showQuestion();
        }

        function hideQuiz() {
            modal.classList.remove('active');
            modal.querySelector('.quiz-modal').classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
                currentQuestion = 0;
                score = 0;
                questionContainer.style.display = 'block';
                resultContainer.style.display = 'none';
                progressBar.style.width = '0%';
            }, 300);
        }

        function showQuestion() {
            questionText.textContent = questions[currentQuestion];
            progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;
        }

        function handleAnswer(points) {
            score += points;
            currentQuestion++;

            if (currentQuestion < questions.length) {
                showQuestion();
            } else {
                showResult();
            }
        }

        function showResult() {
            questionContainer.style.display = 'none';
            resultContainer.style.display = 'block';
            progressBar.style.width = '100%';

            if (score >= 5) {
                resultContainer.innerHTML = `
                    <p class="result-text" style="color: #007BFF;">Vous devez créer un welcomebook !</p>
                    <a href="https://carnet-premium.glide.page" class="create-btn">Créer</a>
                `;
            } else {
                resultContainer.innerHTML = `
                    <p class="result-text" style="color: #dc3545;">Vous ne devez pas forcément utiliser mes services, bonne continuation !</p>
                    <button class="restart-btn" onclick="window.location.reload()">Recommencer</button>
                `;
            }
        }

        yesBtn.addEventListener('click', () => handleAnswer(2));
        noBtn.addEventListener('click', () => handleAnswer(0));
        closeBtn.addEventListener('click', hideQuiz);

        // Fonction pour vérifier le scroll
        function checkScroll() {
            if (quizShown) return;
            
            const scrolled = window.scrollY;
            const viewportHeight = window.innerHeight;
            const totalHeight = document.documentElement.scrollHeight;
            
            // Calculer le pourcentage de scroll (50% = 0.5)
            const scrollPercentage = scrolled / (totalHeight - viewportHeight);
            
            // Déclencher à 50% de scroll
            if (scrollPercentage >= 0.5) {
                showQuiz();
                quizShown = true;
                window.removeEventListener('scroll', checkScroll);
            }
        }

        // Ajouter l'écouteur d'événement pour le scroll
        window.addEventListener('scroll', checkScroll);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                hideQuiz();
            }
        });
    }
});