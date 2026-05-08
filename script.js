// Digital Shot - Script mejorado con sistema de carpetas y nuevos paquetes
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
            
            const size = Math.random() * 4 + 1;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;
            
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
        if (!menuToggle) return;
        
        menuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            this.classList.toggle('active');
            if (navMenu) navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu && navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        navLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
        
        document.addEventListener('click', (e) => {
            if (navMenu && menuToggle && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                closeMenu();
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMenu();
        });
    }
    
    function closeMenu() {
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
        if (menuToggle) menuToggle.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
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
                if (targetElement && header) {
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
            
            if (header) {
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
            }
            
            if (scrollTopBtn) {
                if (currentScroll > 500) {
                    scrollTopBtn.classList.add('visible');
                } else {
                    scrollTopBtn.classList.remove('visible');
                }
            }
            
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
        handleScroll();
    }
    
    // ============================================
    // 5. Botón Scroll to Top
    // ============================================
    function initScrollTop() {
        if (scrollTopBtn) {
            scrollTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }
    
    // ============================================
    // 6. Efectos de Hover
    // ============================================
    function initHoverEffects() {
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
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
            });
        });
    }

// ============================================
// 10. PORTFOLIO - SISTEMA DE CARPETAS (CON BOTÓN FLOTANTE MEJORADO PARA MÓVIL)
// ============================================
function initPortfolio() {
    const foldersView = document.getElementById('foldersView');
    const photosView = document.getElementById('photosView');
    const foldersGrid = document.querySelector('.folders-grid');
    const photosGrid = document.getElementById('photosGrid');
    const folderNavigation = document.getElementById('folderNavigation');
    const currentFolderSpan = document.getElementById('currentFolder');
    const backButton = document.getElementById('backToFolders');
    const portfolioSection = document.getElementById('portfolio');

    if (!foldersGrid) return;

    // Verificar si es dispositivo móvil
    const isMobile = window.innerWidth <= 768;

    // Crear botón flotante para volver a carpetas (si no existe)
    let floatingBackButton = document.querySelector('.floating-back-btn');
    if (!floatingBackButton) {
        floatingBackButton = document.createElement('button');
        floatingBackButton.className = 'floating-back-btn';
        floatingBackButton.innerHTML = isMobile ? '<i class="fas fa-arrow-left"></i>' : '<i class="fas fa-arrow-left"></i> <span>Volver a carpetas</span>';
        floatingBackButton.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 20px;
            z-index: 999;
            background: linear-gradient(135deg, #FF3366, #FF6B35);
            border: none;
            color: white;
            padding: ${isMobile ? '14px' : '12px 20px'};
            border-radius: ${isMobile ? '50%' : '50px'};
            font-weight: 600;
            cursor: pointer;
            display: none;
            align-items: center;
            justify-content: center;
            gap: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            transition: all 0.3s ease;
            font-family: inherit;
            width: ${isMobile ? '50px' : 'auto'};
            height: ${isMobile ? '50px' : 'auto'};
        `;
        document.body.appendChild(floatingBackButton);

        // Evento del botón flotante
        floatingBackButton.addEventListener('click', () => {
            backToFolders();
        });

        // Hover effect solo para desktop
        if (!isMobile) {
            floatingBackButton.addEventListener('mouseenter', () => {
                floatingBackButton.style.transform = 'scale(1.05)';
                floatingBackButton.style.boxShadow = '0 0 20px rgba(255,51,102,0.5)';
            });
            floatingBackButton.addEventListener('mouseleave', () => {
                floatingBackButton.style.transform = 'scale(1)';
                floatingBackButton.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
            });
        }
    }

    const folders = [
        { id: 'deportivas', name: 'Deportivas' },
        { id: 'nocturnas', name: 'Deportivas Nocturnas' },
        { id: 'casual', name: 'Sesión Casual' },
        { id: 'pareja', name: 'Sesión en Pareja' },
    ];

    const photosData = {
        deportivas: [
            { title: 'Deportivas', desc: 'Player 1', image: 'Imagenes/Deportivas/1.jpg' },
            { title: 'Deportivas', desc: 'Player 2', image: 'Imagenes/Deportivas/2.jpg' },
            { title: 'Deportivas', desc: 'Player 3', image: 'Imagenes/Deportivas/3.jpg' },
            { title: 'Deportivas', desc: 'Player 4', image: 'Imagenes/Deportivas/4.jpg' },
            { title: 'Deportivas', desc: 'Player 5', image: 'Imagenes/Deportivas/5.png' },
            { title: 'Deportivas', desc: 'Player 6', image: 'Imagenes/Deportivas/6.png' },
            { title: 'Deportivas', desc: 'Player 7', image: 'Imagenes/Deportivas/7.jpg' },
            { title: 'Deportivas', desc: 'Player 8', image: 'Imagenes/Deportivas/8.jpg' },
            { title: 'Deportivas', desc: 'Player 9', image: 'Imagenes/Deportivas/9.jpg' },
            { title: 'Deportivas', desc: 'Player 10', image: 'Imagenes/Deportivas/10.jpg' },
            { title: 'Deportivas', desc: 'Player 11', image: 'Imagenes/Deportivas/11.jpg' },
            { title: 'Deportivas', desc: 'Player 12', image: 'Imagenes/Deportivas/12.jpg' },
            { title: 'Deportivas', desc: 'Player 13', image: 'Imagenes/Deportivas/13.jpg' },
            { title: 'Deportivas', desc: 'Player 14', image: 'Imagenes/Deportivas/14.jpg' },
            { title: 'Deportivas', desc: 'Player 15', image: 'Imagenes/Deportivas/15.jpg' },
            { title: 'Deportivas', desc: 'Player 16', image: 'Imagenes/Deportivas/16.jpg' },
            { title: 'Deportivas', desc: 'Player 17', image: 'Imagenes/Deportivas/17.jpg' },
            { title: 'Deportivas', desc: 'Player 18', image: 'Imagenes/Deportivas/18.jpg' },    
            { title: 'Deportivas', desc: 'Player 19', image: 'Imagenes/Deportivas/19.jpg' },
            { title: 'Deportivas', desc: 'Player 20', image: 'Imagenes/Deportivas/20.jpg' },
            { title: 'Deportivas', desc: 'Player 21', image: 'Imagenes/Deportivas/21.jpg' },
            { title: 'Deportivas', desc: 'Player 22', image: 'Imagenes/Deportivas/22.jpg' },
            { title: 'Deportivas', desc: 'Player 23', image: 'Imagenes/Deportivas/23.jpg' },
            { title: 'Deportivas', desc: 'Player 24', image: 'Imagenes/Deportivas/24.jpg' },
            { title: 'Deportivas', desc: 'Player 25', image: 'Imagenes/Deportivas/25.jpg' },
            { title: 'Deportivas', desc: 'Player 26', image: 'Imagenes/Deportivas/26.jpg' },
            { title: 'Deportivas', desc: 'Player 27', image: 'Imagenes/Deportivas/27.jpg' },    
            { title: 'Deportivas', desc: 'Player 28', image: 'Imagenes/Deportivas/28.jpg' },
            { title: 'Deportivas', desc: 'Player 29', image: 'Imagenes/Deportivas/29.jpg' },
            { title: 'Deportivas', desc: 'Player 30', image: 'Imagenes/Deportivas/30.jpg' },
            { title: 'Deportivas', desc: 'Player 31', image: 'Imagenes/Deportivas/31.jpg' },
            { title: 'Deportivas', desc: 'Player 32', image: 'Imagenes/Deportivas/32.jpg' },
            { title: 'Deportivas', desc: 'Player 33', image: 'Imagenes/Deportivas/33.jpg' },
            { title: 'Deportivas', desc: 'Player 34', image: 'Imagenes/Deportivas/34.jpg' },
            { title: 'Deportivas', desc: 'Player 35', image: 'Imagenes/Deportivas/35.jpg' },
            { title: 'Deportivas', desc: 'Player 36', image: 'Imagenes/Deportivas/36.jpg' }         
        ],
        nocturnas: [
            { title: 'Deportivas Nocturnas', desc: 'Player 1', image: 'Imagenes/Nocturnas/1.jpg' },
            { title: 'Deportivas Nocturnas', desc: 'Player 2', image: 'Imagenes/Nocturnas/2.jpg' },
            { title: 'Deportivas Nocturnas', desc: 'Player 3', image: 'Imagenes/Nocturnas/3.jpg' },
            { title: 'Deportivas Nocturnas', desc: 'Player 4', image: 'Imagenes/Nocturnas/4.jpg' },
            { title: 'Deportivas Nocturnas', desc: 'Player 5', image: 'Imagenes/Nocturnas/5.jpg' },
            { title: 'Deportivas Nocturnas', desc: 'Player 6', image: 'Imagenes/Nocturnas/6.jpg' },
            { title: 'Deportivas Nocturnas', desc: 'Player 7', image: 'Imagenes/Nocturnas/7.jpg' }
        ],
        casual: [
            { title: 'Casual', desc: 'Person 1', image: 'Imagenes/Casuales/1.jpg' },
            { title: 'Casual', desc: 'Person 2', image: 'Imagenes/Casuales/2.jpg' },  
            { title: 'Casual', desc: 'Person 3', image: 'Imagenes/Casuales/3.jpg' }, 
            { title: 'Casual', desc: 'Person 4', image: 'Imagenes/Casuales/4.jpg' },
            { title: 'Casual', desc: 'Person 5', image: 'Imagenes/Casuales/5.jpg' },
            { title: 'Casual', desc: 'Person 6', image: 'Imagenes/Casuales/6.jpg' },
            { title: 'Casual', desc: 'Person 7', image: 'Imagenes/Casuales/7.jpg' },
            { title: 'Casual', desc: 'Person 8', image: 'Imagenes/Casuales/8.jpg' },  
            { title: 'Casual', desc: 'Person 9', image: 'Imagenes/Casuales/9.jpg' }, 
            { title: 'Casual', desc: 'Person 10', image: 'Imagenes/Casuales/10.jpg' },
            { title: 'Casual', desc: 'Person 11', image: 'Imagenes/Casuales/11.jpg' },
            { title: 'Casual', desc: 'Person 12', image: 'Imagenes/Casuales/12.jpg' },
            { title: 'Casual', desc: 'Person 13', image: 'Imagenes/Casuales/13.jpg' },
            { title: 'Casual', desc: 'Person 14', image: 'Imagenes/Casuales/14.jpg' }
        ],
        pareja: [
            { title: 'Pareja 1', desc: 'Foto 1', image: 'Imagenes/Pareja/1.jpg' },
            { title: 'Pareja 2', desc: 'Foto 1', image: 'Imagenes/Pareja/2.jpg' },
            { title: 'Pareja 3', desc: 'Foto 1', image: 'Imagenes/Pareja/3.jpg' },
            { title: 'Pareja 4', desc: 'Foto 1', image: 'Imagenes/Pareja/4.jpg' },
            { title: 'Pareja 5', desc: 'Foto 1', image: 'Imagenes/Pareja/5.jpg' },
            { title: 'Pareja 6', desc: 'Foto 1', image: 'Imagenes/Pareja/6.jpg' },
            { title: 'Pareja 7', desc: 'Foto 1', image: 'Imagenes/Pareja/7.jpg' }
        ]
    };

    function renderFolders() {
        if (!foldersGrid) return;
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
            `;
            
            folderItem.addEventListener('click', () => openFolder(folder.id, folder.name));
            foldersGrid.appendChild(folderItem);
        });
    }

    function openFolder(folderId, folderName) {
        const photos = photosData[folderId];
        if (!photos) return;
        
        if (foldersView) foldersView.style.display = 'none';
        if (photosView) photosView.style.display = 'block';
        if (folderNavigation) folderNavigation.style.display = 'flex';
        if (currentFolderSpan) currentFolderSpan.innerHTML = `<i class="fas fa-folder-open"></i> ${folderName}`;
        
        // Mostrar el botón flotante
        if (floatingBackButton) {
            floatingBackButton.style.display = 'flex';
        }
        
        if (photosGrid) {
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
        
        // Scroll automático al inicio de la galería
        setTimeout(() => {
            if (portfolioSection) {
                const headerHeight = header ? header.offsetHeight : 80;
                const portfolioTop = portfolioSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: portfolioTop,
                    behavior: 'smooth'
                });
            } else if (photosView) {
                photosView.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }

    function backToFolders() {
        if (foldersView) foldersView.style.display = 'block';
        if (photosView) photosView.style.display = 'none';
        if (folderNavigation) folderNavigation.style.display = 'none';
        
        // Ocultar el botón flotante
        if (floatingBackButton) {
            floatingBackButton.style.display = 'none';
        }
        
        // Scroll suave al inicio de las carpetas
        setTimeout(() => {
            if (portfolioSection) {
                const headerHeight = header ? header.offsetHeight : 80;
                const portfolioTop = portfolioSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: portfolioTop,
                    behavior: 'smooth'
                });
            } else if (foldersView) {
                foldersView.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }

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

            if (prevBtn) prevBtn.style.display = newIndex === 0 ? 'none' : 'flex';
            if (nextBtn) nextBtn.style.display = newIndex === photos.length - 1 ? 'none' : 'flex';
        }

        if (photos.length > 1) {
            if (prevBtn) prevBtn.addEventListener('click', () => {
                if (currentIndex > 0) updateModalImage(currentIndex - 1);
            });
            if (nextBtn) nextBtn.addEventListener('click', () => {
                if (currentIndex < photos.length - 1) updateModalImage(currentIndex + 1);
            });
            if (prevBtn) prevBtn.style.display = currentIndex === 0 ? 'none' : 'flex';
            if (nextBtn) nextBtn.style.display = currentIndex === photos.length - 1 ? 'none' : 'flex';
        } else {
            if (prevBtn) prevBtn.style.display = 'none';
            if (nextBtn) nextBtn.style.display = 'none';
        }

        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.remove();
                document.body.style.overflow = '';
            });
        }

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

    // Estilos mejorados para el modal y botones flotantes
    const modalStyles = document.createElement('style');
    modalStyles.textContent = `
        .portfolio-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(10, 10, 15, 0.95);
            backdrop-filter: blur(5px);
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
        }
        
        .portfolio-modal .modal-content {
            position: relative;
            max-width: 90vw;
            max-height: 90vh;
            background: var(--bg-card, #1a1a2e);
            border-radius: var(--radius-xl, 1.5rem);
            overflow: hidden;
            box-shadow: var(--shadow-lg, 0 16px 48px rgba(0,0,0,0.5));
            display: flex;
            flex-direction: column;
        }
        
        .portfolio-modal .modal-close {
            position: absolute;
            top: 15px;
            right: 20px;
            font-size: 28px;
            color: white;
            cursor: pointer;
            z-index: 10;
            width: 40px;
            height: 40px;
            background: rgba(0,0,0,0.5);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        }
        
        .portfolio-modal .modal-close:hover {
            background: var(--accent-primary, #FF3366);
            transform: rotate(90deg);
        }
        
        .portfolio-modal .modal-image-container {
            width: 100%;
            height: auto;
            max-height: 70vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: var(--bg-primary, #0A0A0F);
            overflow: auto;
        }
        
        .portfolio-modal .modal-image-container img {
            max-width: 100%;
            max-height: 70vh;
            width: auto;
            height: auto;
            object-fit: contain;
            display: block;
            margin: 0 auto;
        }
        
        .portfolio-modal .modal-info {
            padding: 20px;
            background: var(--bg-card, #16161F);
            color: var(--text-primary, white);
        }
        
        .portfolio-modal .modal-info h3 {
            font-family: 'Montserrat', sans-serif;
            font-size: 1.3rem;
            color: var(--text-primary, white);
            margin-bottom: 8px;
        }
        
        .portfolio-modal .modal-info p {
            color: var(--text-tertiary, #B0B0C0);
            margin-bottom: 5px;
            font-size: 0.9rem;
        }
        
        .portfolio-modal .modal-category {
            font-size: 0.8rem;
            color: var(--accent-secondary, #00E5FF);
            font-weight: 600;
            margin-top: 8px;
        }
        
        .portfolio-modal .modal-prev,
        .portfolio-modal .modal-next {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(255,255,255,0.15);
            backdrop-filter: blur(5px);
            color: white;
            border: none;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            font-size: 1.2rem;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .portfolio-modal .modal-prev:hover,
        .portfolio-modal .modal-next:hover {
            background: var(--accent-primary, #FF3366);
            transform: translateY(-50%) scale(1.1);
        }
        
        .portfolio-modal .modal-prev {
            left: 20px;
        }
        
        .portfolio-modal .modal-next {
            right: 20px;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        /* ============================================
           ESTILOS RESPONSIVE PARA MÓVIL
        ============================================ */
        @media (max-width: 768px) {
            .portfolio-modal .modal-prev,
            .portfolio-modal .modal-next {
                width: 40px;
                height: 40px;
                font-size: 1rem;
            }
            
            .portfolio-modal .modal-close {
                width: 35px;
                height: 35px;
                font-size: 24px;
                top: 10px;
                right: 10px;
            }
            
            .portfolio-modal .modal-info h3 {
                font-size: 1rem;
            }
            
            .portfolio-modal .modal-info p {
                font-size: 0.75rem;
            }
            
            /* Ajustes para el botón flotante de volver */
            .floating-back-btn {
                bottom: 80px !important;
                left: 15px !important;
                width: 50px !important;
                height: 50px !important;
                border-radius: 50% !important;
                padding: 0 !important;
                box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            }
            
            .floating-back-btn i {
                font-size: 1.3rem;
                margin: 0;
            }
            
            .floating-back-btn span {
                display: none;
            }
        }
    `;
    document.head.appendChild(modalStyles);

    if (backButton) {
        backButton.addEventListener('click', backToFolders);
    }
    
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

            const name = document.getElementById('name')?.value.trim() || '';
            const phone = document.getElementById('phone')?.value.trim() || '';
            const email = document.getElementById('email')?.value.trim() || '';
            const packageInterest = document.getElementById('package-interest')?.value || '';
            const message = document.getElementById('message')?.value.trim() || '';

            if (!name || !email || !message) {
                alert('Por favor, completa los campos obligatorios: Nombre, Correo y Mensaje.');
                return;
            }

            let whatsappMessage = `Hola Gabriel, soy *${name}*. Te contacto desde tu sitio web.%0A%0A`;
            whatsappMessage += `*Mi correo:* ${email}%0A`;
            if (phone) whatsappMessage += `*Mi teléfono:* ${phone}%0A`;
            
            if (packageInterest) {
                let packageText = '';
                switch(packageInterest) {
                    case 'deportivo': packageText = 'Deportivo'; break;
                    case 'social': packageText = 'Sesión Normal'; break;
                    case 'evento': packageText = 'Cobertura de Evento'; break;
                    case 'other': packageText = 'Otro / Personalizado'; break;
                    default: packageText = 'No especificado';
                }
                whatsappMessage += `*Paquete de interés:* ${packageText}%0A`;
            }
            
            whatsappMessage += `%0A*Mensaje:*%0A${message}`;

            const phoneNumber = '522411560686';
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

            window.open(whatsappURL, '_blank');
        });
    }
    
    // ============================================
    // 12. Performance Optimization
    // ============================================
    function initPerformance() {
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {}, 100);
        });
        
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
    // 13. MODAL DE RESERVA CON NUEVOS PAQUETES
    // ============================================
    function initReservationModal() {
        const modal = document.getElementById('modalReserva');
        if (!modal) return;

        // Abrir modal con botón flotante
        const btnAbrirReserva = document.getElementById('btnAbrirReserva');
        if (btnAbrirReserva) {
            btnAbrirReserva.addEventListener('click', function() {
                modal.style.display = 'flex';
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                const fechaInput = document.getElementById('reserva_fecha');
                if (fechaInput) {
                    fechaInput.value = tomorrow.toISOString().split('T')[0];
                }
                if (typeof window.cargarHorariosDisponibles === 'function') {
                    window.cargarHorariosDisponibles();
                }
                if (typeof window.actualizarResumen === 'function') {
                    window.actualizarResumen();
                }
            });
        }

        // Delegación de eventos para los botones de los paquetes
        document.body.addEventListener('click', function(e) {
            let targetBtn = e.target.closest('.open-reservation-modal');
            if (targetBtn) {
                e.preventDefault();
                const packageType = targetBtn.getAttribute('data-package');
                const packageSelect = document.getElementById('reserva_paquete');
                
                if (packageSelect && packageType) {
                    switch(packageType) {
                        case 'deportivo':
                            packageSelect.value = '1';
                            break;
                        case 'social':
                            packageSelect.value = '2';
                            break;
                        case 'evento':
                            packageSelect.value = '3';
                            break;
                        default:
                            packageSelect.value = '';
                    }
                    packageSelect.dispatchEvent(new Event('change'));
                }
                
                modal.style.display = 'flex';
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                const fechaInput = document.getElementById('reserva_fecha');
                if (fechaInput) {
                    fechaInput.value = tomorrow.toISOString().split('T')[0];
                }
                if (typeof window.cargarHorariosDisponibles === 'function') {
                    window.cargarHorariosDisponibles();
                }
                if (typeof window.actualizarResumen === 'function') {
                    window.actualizarResumen();
                }
            }
        });
        
        const closeBtn = document.querySelector('.modal-reserva-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }
        
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // Función para cargar horarios disponibles
    window.cargarHorariosDisponibles = async function() {
        const fechaInput = document.getElementById('reserva_fecha');
        const horaSelect = document.getElementById('reserva_hora');
        if (!fechaInput || !horaSelect) return;
        
        const fecha = fechaInput.value;
        if (!fecha) return;
        
        horaSelect.innerHTML = '<option value="">Cargando horarios...</option>';
        
        // Horarios predeterminados (demo)
        const horariosDisponibles = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
        
        setTimeout(() => {
            horaSelect.innerHTML = '<option value="">Seleccionar hora</option>';
            horariosDisponibles.forEach(horario => {
                const option = document.createElement('option');
                option.value = horario;
                const [h, m] = horario.split(':');
                const horaNum = parseInt(h);
                const periodo = horaNum >= 12 ? 'PM' : 'AM';
                const hora12 = horaNum % 12 || 12;
                option.textContent = `${hora12}:${m} ${periodo}`;
                horaSelect.appendChild(option);
            });
        }, 500);
    };

    // Función para actualizar resumen
    window.actualizarResumen = function() {
        const paqueteSelect = document.getElementById('reserva_paquete');
        const paqueteId = paqueteSelect ? paqueteSelect.value : null;
        const metodoPago = document.querySelector('input[name="metodo_pago"]:checked')?.value;
        const resumenPagoDiv = document.getElementById('resumenPago');
        
        if (!resumenPagoDiv) return;
        
        let precio = 0;
        let paqueteNombre = '';
        
        switch(paqueteId) {
            case '1': 
                precio = 250; 
                paqueteNombre = 'DEPORTIVO (15 fotos)'; 
                break;
            case '2': 
                precio = 600; 
                paqueteNombre = 'SESIÓN NORMAL'; 
                break;
            case '3': 
                precio = 2400; 
                paqueteNombre = 'COBERTURA TOTAL DE EVENTO'; 
                break;
            default: 
                resumenPagoDiv.style.display = 'none';
                return;
        }
        
        const paqueteSpan = document.getElementById('resumenPaquete');
        const totalSpan = document.getElementById('resumenTotal');
        if (paqueteSpan) paqueteSpan.innerHTML = `${paqueteNombre} - $${precio}`;
        if (totalSpan) totalSpan.innerHTML = `$${precio} MXN`;
        
        let detallesPago = '';
        const pagoDetallesDiv = document.getElementById('pagoDetalles');
        if (!pagoDetallesDiv) return;
        
        if (metodoPago === 'tarjeta') {
            detallesPago = `
                <div style="margin-top: 15px;">
                    <p style="color: #FF6B6B; font-weight: bold;">💳 Datos de tarjeta:</p>
                    <input type="text" id="tarjeta_numero" placeholder="Número de tarjeta" style="width:100%; padding:10px; margin:5px 0; border:1px solid #ddd; border-radius:8px;">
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
        
        pagoDetallesDiv.innerHTML = detallesPago;
        resumenPagoDiv.style.display = 'block';
    };

    // Formulario de reserva
    function initReservationForm() {
        const formReserva = document.getElementById('formReserva');
        if (!formReserva) return;

        formReserva.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const horaSelect = document.getElementById('reserva_hora');
            if (!horaSelect || !horaSelect.value) {
                mostrarNotificacion('Por favor selecciona una hora', 'error');
                return;
            }
            
            const submitBtn = formReserva.querySelector('button[type="submit"]');
            const originalText = submitBtn ? submitBtn.innerHTML : '';
            if (submitBtn) {
                submitBtn.innerHTML = '<div class="loading-spinner"></div> Procesando...';
                submitBtn.disabled = true;
            }
            
            const reservaData = {
                nombre: document.getElementById('reserva_nombre')?.value || '',
                email: document.getElementById('reserva_email')?.value || '',
                telefono: document.getElementById('reserva_telefono')?.value || '',
                fecha: document.getElementById('reserva_fecha')?.value || '',
                hora: horaSelect.value,
                paquete_id: document.getElementById('reserva_paquete')?.value || '',
                ubicacion: document.getElementById('reserva_ubicacion')?.value || '',
                mensaje: document.getElementById('reserva_mensaje')?.value || '',
                metodo_pago: document.querySelector('input[name="metodo_pago"]:checked')?.value || ''
            };
            
            setTimeout(() => {
                let mensajeWhatsApp = `📸 *NUEVA RESERVA* 📸%0A%0A`;
                mensajeWhatsApp += `*Nombre:* ${reservaData.nombre}%0A`;
                mensajeWhatsApp += `*Email:* ${reservaData.email}%0A`;
                mensajeWhatsApp += `*Teléfono:* ${reservaData.telefono}%0A`;
                mensajeWhatsApp += `*Fecha:* ${reservaData.fecha}%0A`;
                mensajeWhatsApp += `*Hora:* ${reservaData.hora}%0A`;
                
                let paqueteText = '';
                switch(reservaData.paquete_id) {
                    case '1': paqueteText = 'DEPORTIVO ($250)'; break;
                    case '2': paqueteText = 'SESIÓN NORMAL ($600)'; break;
                    case '3': paqueteText = 'COBERTURA TOTAL ($2,400)'; break;
                    default: paqueteText = 'No especificado';
                }
                mensajeWhatsApp += `*Paquete:* ${paqueteText}%0A`;
                mensajeWhatsApp += `*Método de pago:* ${reservaData.metodo_pago}%0A`;
                if (reservaData.ubicacion) mensajeWhatsApp += `*Ubicación:* ${reservaData.ubicacion}%0A`;
                if (reservaData.mensaje) mensajeWhatsApp += `*Mensaje:* ${reservaData.mensaje}%0A`;
                
                window.open(`https://wa.me/522411560686?text=${mensajeWhatsApp}`, '_blank');
                
                mostrarNotificacion('¡Reserva enviada! Serás redirigido a WhatsApp', 'success');
                
                const modal = document.getElementById('modalReserva');
                if (modal) modal.style.display = 'none';
                formReserva.reset();
                
                if (submitBtn) {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }
            }, 500);
        });
    }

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
    
    // ============================================
    // 14. Inicialización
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
        initPortfolio();
        initContactForm();
        initPerformance();
        initReservationModal();
        initReservationForm();
        
        console.log('Digital Shot - Sitio optimizado cargado');
    }
    
    init();
    
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});