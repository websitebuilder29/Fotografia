// Digital Shot - Script mejorado con sistema de carpetas
document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');
    const scrollTopBtn = document.querySelector('.scroll-top');
    const currentYear = document.getElementById('currentYear');
    const animateElements = document.querySelectorAll('.slide-in, .card-hover, .card-float');
    const particlesContainer = document.getElementById('particles');
    
    // ============================================
    // 1. Sistema de Partículas
    // ============================================
    function createParticles() {
        if (!particlesContainer) return;
        
        const particleCount = 50;
        const colors = ['#FF6B6B', '#4ECDC4', '#FFD166', '#9D50BB'];
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Propiedades aleatorias
            const size = Math.random() * 4 + 1;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;
            
            // Estilos CSS
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: 50%;
                left: ${Math.random() * 100}vw;
                top: ${Math.random() * 100}vh;
                opacity: ${Math.random() * 0.3 + 0.1};
                animation: floatParticle ${duration}s linear ${delay}s infinite;
            `;
            
            particlesContainer.appendChild(particle);
        }
        
        // Añadir keyframe para animación de partículas
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatParticle {
                0% {
                    transform: translateY(0) translateX(0);
                    opacity: 0;
                }
                10% {
                    opacity: 0.3;
                }
                90% {
                    opacity: 0.1;
                }
                100% {
                    transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // ============================================
    // 2. Menú Responsive
    // ============================================
    function initMenu() {
        menuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Cerrar menú al hacer clic en enlaces
        navLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
        
        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                closeMenu();
            }
        });
        
        // Cerrar menú al presionar Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMenu();
        });
    }
    
    function closeMenu() {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // ============================================
    // 3. Smooth Scrolling
    // ============================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    closeMenu();
                }
            });
        });
    }
    
    // ============================================
    // 4. Scroll Effects
    // ============================================
    function initScrollEffects() {
        let lastScroll = 0;
        
        function handleScroll() {
            const currentScroll = window.scrollY;
            
            // Header effect
            if (currentScroll > 100) {
                header.classList.add('scrolled');
                if (currentScroll > lastScroll) {
                    header.style.transform = 'translateY(-100%)';
                } else {
                    header.style.transform = 'translateY(0)';
                }
            } else {
                header.classList.remove('scrolled');
                header.style.transform = 'translateY(0)';
            }
            
            // Scroll to top button
            if (currentScroll > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
            
            // Animaciones al hacer scroll
            animateElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                
                if (elementTop < windowHeight - 100) {
                    element.classList.add('animated');
                }
            });
            
            lastScroll = currentScroll;
        }
        
        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Ejecutar al cargar
    }
    
    // ============================================
    // 5. Botón Scroll to Top
    // ============================================
    function initScrollTop() {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ============================================
    // 6. Efectos de Hover
    // ============================================
    function initHoverEffects() {
        // Efecto ripple en botones
        document.querySelectorAll('.btn-package, .btn-whatsapp, .btn-contact, .btn-submit-enhanced').forEach(button => {
            button.addEventListener('click', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const ripple = this.querySelector('.btn-ripple') || document.createElement('div');
                ripple.className = 'btn-ripple';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                
                if (!this.querySelector('.btn-ripple')) {
                    this.appendChild(ripple);
                }
                
                setTimeout(() => ripple.remove(), 600);
            });
        });
        
        // Efecto parallax suave
        document.querySelectorAll('.hero-shape, .floating-element').forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const x = (e.clientX / window.innerWidth - 0.5) * 20;
                const y = (e.clientY / window.innerHeight - 0.5) * 20;
                element.style.transform = `translate(${x}px, ${y}px)`;
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = '';
            });
        });
    }
    
    // ============================================
    // 7. Actualizar Año
    // ============================================
    function updateYear() {
        if (currentYear) {
            currentYear.textContent = new Date().getFullYear();
        }
    }
    
    // ============================================
    // 8. Optimización de Animaciones
    // ============================================
    function optimizeAnimations() {
        // Usar requestAnimationFrame para animaciones suaves
        let ticking = false;
        
        function updateAnimations() {
            animateElements.forEach(element => {
                const rect = element.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                
                if (rect.top < windowHeight - 100 && rect.bottom > 0) {
                    element.classList.add('animated');
                }
            });
            
            ticking = false;
        }
        
        function onScroll() {
            if (!ticking) {
                requestAnimationFrame(updateAnimations);
                ticking = true;
            }
        }
        
        window.addEventListener('scroll', onScroll, { passive: true });
    }
    
    // ============================================
    // 9. WhatsApp Interactions
    // ============================================
    function initWhatsAppButtons() {
        const whatsappButtons = document.querySelectorAll('[href*="wa.me"]');
        
        whatsappButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Añadir efecto visual
                this.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
                
                // Analytics tracking (opcional)
                console.log('WhatsApp click:', this.textContent.trim());
            });
        });
    }

    // ============================================
    // 10. PORTFOLIO - SISTEMA DE CARPETAS (SIN CONTADOR)
    // ============================================
    function initPortfolio() {
        // Elementos del DOM
        const foldersView = document.getElementById('foldersView');
        const photosView = document.getElementById('photosView');
        const foldersGrid = document.querySelector('.folders-grid');
        const photosGrid = document.getElementById('photosGrid');
        const folderNavigation = document.getElementById('folderNavigation');
        const currentFolderSpan = document.getElementById('currentFolder');
        const backButton = document.getElementById('backToFolders');

        // DATOS DE LAS CARPETAS - SOLO NOMBRES (SIN CONTADOR)
        const folders = [
            { id: 'arbitraje', name: 'Arbitraje en Ecatepec' },
            { id: 'casual', name: 'Sesión Casual' },
            { id: 'cefor', name: 'Cefor 30-30' },
            { id: 'infantil', name: 'Sesion Infantil' },
            { id: 'pareja', name: 'Sesión en Pareja' },
            { id: 'deportiva', name: 'Sesión Deportiva' },
            { id: 'varonil', name: 'Coyotes UPTREP Varonil' },
            { id: 'femenil', name: 'Coyotes UPTREP Femenil' },
            { id: 'nocturna', name: 'Sesión Deportiva Nocturna' },
            { id: 'equipo', name: 'CRI Apizaco' },
            { id: 'arcos', name: 'Tiro con Arco' }
        ];

        // DATOS DE LAS FOTOS (organizadas por carpeta)
        const photosData = {
            arbitraje: [
                { title: 'Arbitraje', desc: 'Arbitro 1', image: 'Imagenes/Arbitraje/6.jpg' },
                { title: 'Arbitraje', desc: 'Arbitro 2', image: 'Imagenes/Arbitraje/7.jpg' },
                { title: 'Arbitraje', desc: 'Arbitro 3', image: 'Imagenes/Arbitraje/1.png' },
                { title: 'Arbitraje', desc: 'Arbitro 1', image: 'Imagenes/Arbitraje/5.jpg' },
                { title: 'Arbitraje', desc: 'Arbitro 2', image: 'Imagenes/Arbitraje/8.jpg' },
                { title: 'Arbitraje', desc: 'Arbitro 3', image: 'Imagenes/Arbitraje/3.jpg' },
                { title: 'Arbitraje', desc: 'Arbitro 1', image: 'Imagenes/Arbitraje/6.jpg' },  
                { title: 'Arbitraje', desc: 'Arbitro 2', image: 'Imagenes/Arbitraje/4.jpg' },  
                { title: 'Arbitraje', desc: 'Arbitro 3', image: 'Imagenes/Arbitraje/2.jpg' },            
            ],

            casual: [
                { title: 'Sesion Casual 1', desc: 'Sesión casual', image: 'Imagenes/Casual/1.jpg' },
                { title: 'Sesion Casual 2', desc: 'Sesión casual', image: 'Imagenes/Casual/2.jpg' },
                { title: 'Sesion Casual 3', desc: 'Sesión casual', image: 'Imagenes/Casual/4.jpg' },
                { title: 'Sesion Casual 4', desc: 'Sesión casual', image: 'Imagenes/Casual/3.jpg' },
                { title: 'Sesion Casual 5', desc: 'Sesión casual', image: 'Imagenes/Casual/7.jpg' },
                { title: 'Sesion Casual 6', desc: 'Sesión casual', image: 'Imagenes/Casual/5.jpg' },
                { title: 'Sesion Casual 7', desc: 'Sesión casual', image: 'Imagenes/Casual/6.jpg' }
            ],
            
            cefor: [
                { title: 'Cefor 1', desc: 'Jugador 1', image: 'Imagenes/Cefor30-30/1.png' },
                { title: 'Cefor 2', desc: 'Jugador 2', image: 'Imagenes/Cefor30-30/2.jpg' },  
                { title: 'Cefor 3', desc: 'Jugador 3', image: 'Imagenes/Cefor30-30/3.jpg' }, 
                { title: 'Cefor 4', desc: 'Jugador 1', image: 'Imagenes/Cefor30-30/4.jpg' },
                { title: 'Cefor 5', desc: 'Jugador 2', image: 'Imagenes/Cefor30-30/5.jpg' },
                { title: 'Cefor 6', desc: 'Jugador 3', image: 'Imagenes/Cefor30-30/6.jpg' }
            ],

            infantil: [
                { title: 'Infantil', desc: 'Pose 1', image: 'Imagenes/Infantil/1.jpg' },
                { title: 'Infantil', desc: 'Pose 2', image: 'Imagenes/Infantil/2.jpg' },  
                { title: 'Infantil', desc: 'Pose 3', image: 'Imagenes/Infantil/3.jpg' }, 
                { title: 'Infantil', desc: 'Pose 4', image: 'Imagenes/Infantil/4.jpg' },
                { title: 'Infantil', desc: 'Pose 5', image: 'Imagenes/Infantil/5.jpg' },
                { title: 'Infantil', desc: 'Pose 6', image: 'Imagenes/Infantil/6.jpg' },
                { title: 'Infantil', desc: 'Pose 7', image: 'Imagenes/Infantil/7.jpg' }
            ],

            pareja: [
                { title: 'Pareja 1', desc: 'Foto 1', image: 'Imagenes/Pareja/1.jpg' },
                { title: 'Pareja 2', desc: 'Foto 1', image: 'Imagenes/Pareja/2.jpg' },
                { title: 'Pareja 3', desc: 'Foto 1', image: 'Imagenes/Pareja/3.jpg' },
                { title: 'Pareja 4', desc: 'Foto 1', image: 'Imagenes/Pareja/4.jpg' },
                { title: 'Pareja 5', desc: 'Foto 1', image: 'Imagenes/Pareja/5.jpg' },
                { title: 'Pareja 6', desc: 'Foto 1', image: 'Imagenes/Pareja/6.jpg' },
                { title: 'Pareja 7', desc: 'Foto 1', image: 'Imagenes/Pareja/7.jpg' }
            ],

            deportiva: [
                { title: 'Deportiva', desc: 'Toma 1', image: 'Imagenes/Deportiva/1.jpg' },
                { title: 'Deportiva', desc: 'Toma 2', image: 'Imagenes/Deportiva/2.jpg' },
                { title: 'Deportiva', desc: 'Toma 3', image: 'Imagenes/Deportiva/3.jpg' },
                { title: 'Deportiva', desc: 'Toma 4', image: 'Imagenes/Deportiva/4.jpg' },
                { title: 'Deportiva', desc: 'Toma 5', image: 'Imagenes/Deportiva/5.jpg' },
                { title: 'Deportiva', desc: 'Toma 6', image: 'Imagenes/Deportiva/6.jpg' }
            ],

            varonil: [
                { title: 'Varonil', desc: 'Jugador 1', image: 'Imagenes/Varonil/1.jpg' },
                { title: 'Varonil', desc: 'Jugador 2', image: 'Imagenes/Varonil/2.jpg' },  
                { title: 'Varonil', desc: 'Jugador 3', image: 'Imagenes/Varonil/3.jpg' }, 
                { title: 'Varonil', desc: 'Jugador 4', image: 'Imagenes/Varonil/4.jpg' },
                { title: 'Varonil', desc: 'Jugador 5', image: 'Imagenes/Varonil/5.jpg' },
                { title: 'Varonil', desc: 'Jugador 6', image: 'Imagenes/Varonil/6.jpg' },
                { title: 'Varonil', desc: 'Jugador 7', image: 'Imagenes/Varonil/7.jpg' }
            ],

            femenil: [
                { title: 'Femenil', desc: 'Jugadora 1', image: 'Imagenes/Femenil/1.jpg' },
                { title: 'Femenil', desc: 'Jugadora 2', image: 'Imagenes/Femenil/2.jpg' },
                { title: 'Femenil', desc: 'Jugadora 3', image: 'Imagenes/Femenil/3.jpg' },
                { title: 'Femenil', desc: 'Jugadora 4', image: 'Imagenes/Femenil/4.jpg' },
                { title: 'Femenil', desc: 'Jugadora 5', image: 'Imagenes/Femenil/5.jpg' },
                { title: 'Femenil', desc: 'Jugadora 6', image: 'Imagenes/Femenil/6.jpg' }
            ],

            nocturna: [
                { title: 'Nocturno', desc: 'Jugador 1', image: 'Imagenes/Nocturna/1.jpg' },
                { title: 'Nocturno', desc: 'Jugador 2', image: 'Imagenes/Nocturna/2.jpg' },
                { title: 'Nocturno', desc: 'Jugador 3', image: 'Imagenes/Nocturna/3.jpg' },
                { title: 'Nocturno', desc: 'Jugador 4', image: 'Imagenes/Nocturna/4.jpg' },
                { title: 'Nocturno', desc: 'Jugador 5', image: 'Imagenes/Nocturna/5.jpg' },
                { title: 'Nocturno', desc: 'Jugador 6', image: 'Imagenes/Nocturna/6.jpg' },
                { title: 'Nocturno', desc: 'Jugador 7', image: 'Imagenes/Nocturna/7.jpg' }
            ]
        };

        function renderFolders() {
            foldersGrid.innerHTML = '';
            
            folders.forEach(folder => {
                const folderItem = document.createElement('div');
                folderItem.className = 'folder-item';
                folderItem.dataset.folder = folder.id;
                
                folderItem.innerHTML = `
                    <div class="folder-shine"></div>
                    <div class="folder-icon">
                        <i class="fas fa-folder"></i>
                    </div>
                    <h3>${folder.name}</h3>
                    <!-- Contador eliminado -->
                `;
                
                folderItem.addEventListener('click', () => openFolder(folder.id, folder.name));
                foldersGrid.appendChild(folderItem);
            });
        }

        // Función para abrir una carpeta
        function openFolder(folderId, folderName) {
            const photos = photosData[folderId];
            
            if (!photos) return;
            
            // Ocultar vista de carpetas, mostrar vista de fotos
            foldersView.style.display = 'none';
            photosView.style.display = 'block';
            folderNavigation.style.display = 'flex';
            
            // Actualizar nombre de carpeta actual
            currentFolderSpan.innerHTML = `<i class="fas fa-folder-open"></i> ${folderName}`;
            
            // Renderizar fotos
            photosGrid.innerHTML = '';
            
            photos.forEach((photo, index) => {
                const photoItem = document.createElement('div');
                photoItem.className = 'photo-item';
                photoItem.dataset.index = index;
                
                photoItem.innerHTML = `
                    <img src="${photo.image}" alt="${photo.title}" loading="lazy">
                    <div class="photo-overlay">
                        <h4>${photo.title}</h4>
                        <p>${photo.desc}</p>
                    </div>
                `;
                
                photoItem.addEventListener('click', () => openPhotoModal(index, photos, folderName));
                photosGrid.appendChild(photoItem);
            });
        }

        // Función para volver a la vista de carpetas
        function backToFolders() {
            foldersView.style.display = 'block';
            photosView.style.display = 'none';
            folderNavigation.style.display = 'none';
        }

        // Modal para ver fotos en grande
        function openPhotoModal(index, photos, folderName) {
            const currentPhoto = photos[index];
            
            const modal = document.createElement('div');
            modal.className = 'portfolio-modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <span class="modal-close">&times;</span>
                    <div class="modal-image-container">
                        <img src="${currentPhoto.image}" alt="${currentPhoto.title}">
                    </div>
                    <div class="modal-info">
                        <h3>${currentPhoto.title}</h3>
                        <p>${currentPhoto.desc}</p>
                        <p class="modal-category">${folderName}</p>
                    </div>
                    <button class="modal-prev"><i class="fas fa-chevron-left"></i></button>
                    <button class="modal-next"><i class="fas fa-chevron-right"></i></button>
                </div>
            `;
            
            document.body.appendChild(modal);
            document.body.style.overflow = 'hidden';

            // Navegación en modal
            const modalImg = modal.querySelector('.modal-image-container img');
            const modalTitle = modal.querySelector('.modal-info h3');
            const modalDesc = modal.querySelector('.modal-info p:first-of-type');
            const modalCategory = modal.querySelector('.modal-category');
            const prevBtn = modal.querySelector('.modal-prev');
            const nextBtn = modal.querySelector('.modal-next');
            let currentIndex = index;

            function updateModalImage(newIndex) {
                const newPhoto = photos[newIndex];
                modalImg.src = newPhoto.image;
                modalImg.alt = newPhoto.title;
                modalTitle.textContent = newPhoto.title;
                modalDesc.textContent = newPhoto.desc;
                modalCategory.textContent = folderName;
                currentIndex = newIndex;

                prevBtn.style.display = newIndex === 0 ? 'none' : 'flex';
                nextBtn.style.display = newIndex === photos.length - 1 ? 'none' : 'flex';
            }

            if (photos.length > 1) {
                prevBtn.addEventListener('click', () => {
                    if (currentIndex > 0) updateModalImage(currentIndex - 1);
                });
                
                nextBtn.addEventListener('click', () => {
                    if (currentIndex < photos.length - 1) updateModalImage(currentIndex + 1);
                });

                prevBtn.style.display = currentIndex === 0 ? 'none' : 'flex';
                nextBtn.style.display = currentIndex === photos.length - 1 ? 'none' : 'flex';
            } else {
                prevBtn.style.display = 'none';
                nextBtn.style.display = 'none';
            }

            // Cerrar modal
            const closeBtn = modal.querySelector('.modal-close');
            closeBtn.addEventListener('click', () => {
                modal.remove();
                document.body.style.overflow = '';
            });

            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.remove();
                    document.body.style.overflow = '';
                }
            });

            document.addEventListener('keydown', function escapeHandler(e) {
                if (e.key === 'Escape') {
                    modal.remove();
                    document.body.style.overflow = '';
                    document.removeEventListener('keydown', escapeHandler);
                }
            });
        }

        // Estilos del modal
        const modalStyles = document.createElement('style');
        modalStyles.textContent = `
            .portfolio-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(26, 26, 46, 0.95);
                z-index: 2000;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.3s ease;
            }
            
            .modal-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
                background: var(--light);
                border-radius: var(--radius-xl);
                overflow: hidden;
                box-shadow: var(--shadow-xl);
            }
            
            .modal-close {
                position: absolute;
                top: 15px;
                right: 20px;
                font-size: 30px;
                color: var(--light);
                cursor: pointer;
                z-index: 10;
                width: 40px;
                height: 40px;
                background: rgba(0,0,0,0.3);
                border-radius: var(--radius-full);
                display: flex;
                align-items: center;
                justify-content: center;
                transition: var(--transition-base);
            }
            
            .modal-close:hover {
                background: var(--primary);
                transform: rotate(90deg);
            }
            
            .modal-image-container {
                width: 100%;
                height: auto;
                max-height: 70vh;
                overflow: hidden;
            }
            
            .modal-image-container img {
                width: 100%;
                height: 100%;
                object-fit: contain;
            }
            
            .modal-info {
                padding: 20px;
                background: var(--light);
            }
            
            .modal-info h3 {
                font-family: 'Montserrat', sans-serif;
                font-size: 24px;
                color: var(--dark);
                margin-bottom: 10px;
            }
            
            .modal-info p {
                color: var(--gray);
                margin-bottom: 5px;
            }
            
            .modal-category {
                font-size: 14px;
                color: var(--primary);
                font-weight: 600;
            }
            
            .modal-prev,
            .modal-next {
                position: absolute;
                top: 50%;
                transform: translateY(-50%);
                background: rgba(255,255,255,0.2);
                color: var(--light);
                border: none;
                width: 50px;
                height: 50px;
                border-radius: var(--radius-full);
                font-size: 20px;
                cursor: pointer;
                transition: var(--transition-base);
                display: flex;
                align-items: center;
                justify-content: center;
                backdrop-filter: blur(5px);
            }
            
            .modal-prev:hover,
            .modal-next:hover {
                background: var(--primary);
            }
            
            .modal-prev {
                left: 20px;
            }
            
            .modal-next {
                right: 20px;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;
        document.head.appendChild(modalStyles);

        // Event listener para botón "Volver"
        backButton.addEventListener('click', backToFolders);

        // Inicializar vista de carpetas
        renderFolders();
    }

    // ============================================
    // 11. FORMULARIO DE CONTACTO
    // ============================================
    function initContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (!contactForm) return;

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Obtener valores del formulario
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const packageInterest = document.getElementById('package-interest').value;
            const message = document.getElementById('message').value.trim();

            // Validación básica
            if (!name || !email || !message) {
                alert('Por favor, completa los campos obligatorios: Nombre, Correo y Mensaje.');
                return;
            }

            // Construir mensaje para WhatsApp
            let whatsappMessage = `Hola Gabriel, soy *${name}*. Te contacto desde tu sitio web.%0A%0A`;
            whatsappMessage += `*Mi correo:* ${email}%0A`;
            if (phone) whatsappMessage += `*Mi teléfono:* ${phone}%0A`;
            
            if (packageInterest) {
                let packageText = '';
                switch(packageInterest) {
                    case 'express': packageText = 'Express'; break;
                    case 'social': packageText = 'Social Media'; break;
                    case 'pro': packageText = 'Pro Session'; break;
                    case 'other': packageText = 'Otro / Personalizado'; break;
                    default: packageText = 'No especificado';
                }
                whatsappMessage += `*Paquete de interés:* ${packageText}%0A`;
            }
            
            whatsappMessage += `%0A*Mensaje:*%0A${message}`;

            // Número de WhatsApp
            const phoneNumber = '522411560686';
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

            // Abrir WhatsApp en una nueva ventana
            window.open(whatsappURL, '_blank');
        });
    }
    
    // ============================================
    // 12. Performance Optimization
    // ============================================
    function initPerformance() {
        // Debounce scroll events
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                // Actualizar elementos que necesitan recálculo
            }, 100);
        });
        
        // Lazy load images
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // ============================================
    // 13. Inicialización
    // ============================================
    function init() {
        createParticles();
        initMenu();
        initSmoothScroll();
        initScrollEffects();
        initScrollTop();
        initHoverEffects();
        updateYear();
        optimizeAnimations();
        initWhatsAppButtons();
        initPortfolio(); // Sistema de carpetas sin contador
        initContactForm(); // Formulario de contacto
        initPerformance();
        
        console.log('Digital Shot - Sitio optimizado cargado');
    }
    
    // Ejecutar inicialización
    init();
    
    // Cargar animaciones después de un breve delay
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// =============================================
// SISTEMA DE RESERVAS Y PAGOS
// =============================================
    
    // Elementos del DOM
    const modalReserva = document.getElementById('modalReserva');
    const btnAbrirReserva = document.getElementById('btnAbrirReserva');
    const btnCerrarReserva = document.querySelector('.modal-reserva-close');
    const formReserva = document.getElementById('formReserva');
    const fechaInput = document.getElementById('reserva_fecha');
    const horaSelect = document.getElementById('reserva_hora');
    const paqueteSelect = document.getElementById('reserva_paquete');
    const resumenPago = document.getElementById('resumenPago');
    
    // Configurar fecha mínima (hoy)
    const today = new Date().toISOString().split('T')[0];
    fechaInput.min = today;
    
    // Abrir modal
    if (btnAbrirReserva) {
        btnAbrirReserva.addEventListener('click', function() {
            modalReserva.style.display = 'flex';
            // Establecer fecha por defecto (mañana)
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            fechaInput.value = tomorrow.toISOString().split('T')[0];
            cargarHorariosDisponibles();
            actualizarResumen();
        });
    }
    
    // Cerrar modal
    if (btnCerrarReserva) {
        btnCerrarReserva.addEventListener('click', function() {
            modalReserva.style.display = 'none';
        });
    }
    
    // Cerrar al hacer clic fuera
    modalReserva.addEventListener('click', function(e) {
        if (e.target === modalReserva) {
            modalReserva.style.display = 'none';
        }
    });
    
    // Cargar horarios cuando cambia la fecha
    fechaInput.addEventListener('change', cargarHorariosDisponibles);
    
    // Actualizar resumen cuando cambia el paquete o método de pago
    paqueteSelect.addEventListener('change', actualizarResumen);
    
    document.querySelectorAll('input[name="metodo_pago"]').forEach(radio => {
        radio.addEventListener('change', actualizarResumen);
    });
    
    // Función para cargar horarios disponibles
    async function cargarHorariosDisponibles() {
        const fecha = fechaInput.value;
        if (!fecha) return;
        
        horaSelect.innerHTML = '<option value="">Cargando horarios...</option>';
        
        try {
            const response = await fetch(`api/obtener_horarios.php?fecha=${fecha}`);
            const data = await response.json();
            
            if (data.success && data.horarios.length > 0) {
                horaSelect.innerHTML = '<option value="">Seleccionar hora</option>';
                data.horarios.forEach(horario => {
                    const option = document.createElement('option');
                    option.value = horario.hora;
                    option.textContent = formatearHora(horario.hora);
                    horaSelect.appendChild(option);
                });
            } else {
                horaSelect.innerHTML = '<option value="">No hay horarios disponibles</option>';
            }
        } catch (error) {
            console.error('Error:', error);
            horaSelect.innerHTML = '<option value="">Error al cargar horarios</option>';
            mostrarNotificacion('Error al cargar horarios disponibles', 'error');
        }
    }
    
    // Función para formatear hora (24h a 12h)
    function formatearHora(hora) {
        const [h, m] = hora.split(':');
        const horaNum = parseInt(h);
        const periodo = horaNum >= 12 ? 'PM' : 'AM';
        const hora12 = horaNum % 12 || 12;
        return `${hora12}:${m} ${periodo}`;
    }
    
    // Función para actualizar el resumen de pago
    function actualizarResumen() {
        const paqueteId = paqueteSelect.value;
        const metodoPago = document.querySelector('input[name="metodo_pago"]:checked')?.value;
        
        let precio = 0;
        let paqueteNombre = '';
        
        switch(paqueteId) {
            case '1': precio = 400; paqueteNombre = 'EXPRESS'; break;
            case '2': precio = 700; paqueteNombre = 'SOCIAL MEDIA'; break;
            case '3': precio = 1600; paqueteNombre = 'PRO SESSION'; break;
            default: return;
        }
        
        document.getElementById('resumenPaquete').innerHTML = `${paqueteNombre} - $${precio}`;
        document.getElementById('resumenTotal').innerHTML = `$${precio} MXN`;
        
        // Mostrar detalles según método de pago
        let detallesPago = '';
        if (metodoPago === 'tarjeta') {
            detallesPago = `
                <div style="margin-top: 15px;">
                    <p style="color: #FF6B6B; font-weight: bold;">💳 Datos de tarjeta:</p>
                    <input type="text" id="tarjeta_numero" placeholder="Número de tarjeta" class="form-control" style="width:100%; padding:10px; margin:5px 0; border:1px solid #ddd; border-radius:8px;">
                    <div style="display:flex; gap:10px;">
                        <input type="text" id="tarjeta_fecha" placeholder="MM/AA" style="flex:1; padding:10px; border:1px solid #ddd; border-radius:8px;">
                        <input type="text" id="tarjeta_cvv" placeholder="CVV" style="flex:1; padding:10px; border:1px solid #ddd; border-radius:8px;">
                    </div>
                    <p style="font-size:12px; color:#999; margin-top:5px;">🔒 Pago 100% seguro</p>
                </div>
            `;
        } else if (metodoPago === 'transferencia') {
            detallesPago = `
                <div style="margin-top: 15px; background: #e8f5e9; padding: 15px; border-radius: 10px;">
                    <p style="font-weight: bold;">🏦 Datos para transferencia:</p>
                    <p>Banco: BBVA México</p>
                    <p>Cuenta: 1234 5678 9012 3456</p>
                    <p>CLABE: 012180123456789012</p>
                    <p>Beneficiario: Gabriel Hernández</p>
                    <p style="font-size:12px; margin-top:10px;">*Usa tu nombre como referencia</p>
                </div>
            `;
        } else if (metodoPago === 'efectivo') {
            detallesPago = `
                <div style="margin-top: 15px; background: #fff3e0; padding: 15px; border-radius: 10px;">
                    <p>💰 Pagas en efectivo el día de la sesión</p>
                    <p style="font-size:12px;">*Se requiere un anticipo del 30% para confirmar</p>
                </div>
            `;
        }
        
        document.getElementById('pagoDetalles').innerHTML = detallesPago;
        resumenPago.style.display = 'block';
    }
    
    // Enviar formulario de reserva
    formReserva.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validar horario seleccionado
        if (!horaSelect.value) {
            mostrarNotificacion('Por favor selecciona una hora', 'error');
            return;
        }
        
        const submitBtn = formReserva.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<div class="loading-spinner"></div> Procesando...';
        submitBtn.disabled = true;
        
        // Preparar datos
        const reservaData = {
            nombre: document.getElementById('reserva_nombre').value,
            email: document.getElementById('reserva_email').value,
            telefono: document.getElementById('reserva_telefono').value,
            fecha: fechaInput.value,
            hora: horaSelect.value,
            paquete_id: paqueteSelect.value,
            ubicacion: document.getElementById('reserva_ubicacion').value,
            mensaje: document.getElementById('reserva_mensaje').value,
            metodo_pago: document.querySelector('input[name="metodo_pago"]:checked')?.value
        };
        
        try {
            // 1. Crear la reserva
            const response = await fetch('api/crear_reserva.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(reservaData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                // 2. Procesar el pago
                const pagoResponse = await fetch('api/procesar_pago.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        reserva_id: result.reserva_id,
                        metodo_pago: reservaData.metodo_pago
                    })
                });
                
                const pagoResult = await pagoResponse.json();
                
                if (pagoResult.success) {
                    mostrarNotificacion('🎉 ¡Reserva confirmada! Te hemos enviado los detalles', 'success');
                    
                    // Limpiar formulario y cerrar modal
                    formReserva.reset();
                    modalReserva.style.display = 'none';
                    
                    // Opcional: Enviar mensaje de WhatsApp
                    const mensajeWhatsApp = `Hola Gabriel, soy ${reservaData.nombre}. Acabo de reservar una sesión para el ${reservaData.fecha} a las ${reservaData.hora}. Mi teléfono es ${reservaData.telefono}`;
                    window.open(`https://wa.me/522411560686?text=${encodeURIComponent(mensajeWhatsApp)}`, '_blank');
                } else {
                    mostrarNotificacion('Error en el pago: ' + pagoResult.error, 'error');
                }
            } else {
                mostrarNotificacion('Error: ' + result.error, 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            mostrarNotificacion('Error al procesar la reserva. Intenta de nuevo', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
    
    // Función para mostrar notificaciones
    function mostrarNotificacion(mensaje, tipo) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${tipo}`;
        notification.innerHTML = `
            <i class="fas ${tipo === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${mensaje}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s reverse';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
