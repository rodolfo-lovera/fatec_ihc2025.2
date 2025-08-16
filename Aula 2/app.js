// Estado da apresentação
let currentSlideIndex = 0;
const totalSlides = 8;

// Elementos DOM
let slides;
let prevBtn;
let nextBtn;
let currentSlideSpan;
let sidebarLinks;
let sidebar;
let sidebarToggle;
let revealButtons;

// Inicialização quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    setupEventListeners();
    updateSlideCounter();
    updateSidebarActive();
});

// Inicializar referências dos elementos DOM
function initializeElements() {
    slides = document.querySelectorAll('.slide');
    prevBtn = document.getElementById('prevBtn');
    nextBtn = document.getElementById('nextBtn');
    currentSlideSpan = document.getElementById('currentSlide');
    sidebarLinks = document.querySelectorAll('.sidebar-menu a');
    sidebar = document.querySelector('.sidebar');
    sidebarToggle = document.getElementById('sidebarToggle');
    revealButtons = document.querySelectorAll('.reveal-btn');
}

// Configurar event listeners
function setupEventListeners() {
    // Navegação com botões
    prevBtn.addEventListener('click', previousSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Navegação com teclado
    document.addEventListener('keydown', handleKeyNavigation);
    
    // Links do sidebar
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const slideIndex = parseInt(this.dataset.slide);
            goToSlide(slideIndex);
            
            // Fechar sidebar no mobile após navegação
            if (window.innerWidth <= 1024) {
                closeSidebar();
            }
        });
    });
    
    // Toggle do sidebar para mobile
    sidebarToggle.addEventListener('click', toggleSidebar);
    
    // Botões de revelar conteúdo
    revealButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.dataset.target;
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                toggleRevealContent(targetElement, this);
            }
        });
    });
    
    // Fechar sidebar ao clicar fora (mobile)
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 1024) {
            if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                closeSidebar();
            }
        }
    });
    
    // Responsividade - ajustar sidebar ao redimensionar janela
    window.addEventListener('resize', function() {
        if (window.innerWidth > 1024) {
            sidebar.classList.remove('open');
        }
    });
}

// Navegação com teclado
function handleKeyNavigation(e) {
    switch(e.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
            e.preventDefault();
            previousSlide();
            break;
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ': // Barra de espaço
            e.preventDefault();
            nextSlide();
            break;
        case 'Home':
            e.preventDefault();
            goToSlide(0);
            break;
        case 'End':
            e.preventDefault();
            goToSlide(totalSlides - 1);
            break;
        case 'Escape':
            if (window.innerWidth <= 1024) {
                closeSidebar();
            }
            break;
    }
}

// Ir para slide anterior
function previousSlide() {
    if (currentSlideIndex > 0) {
        goToSlide(currentSlideIndex - 1);
    }
}

// Ir para próximo slide
function nextSlide() {
    if (currentSlideIndex < totalSlides - 1) {
        goToSlide(currentSlideIndex + 1);
    }
}

// Ir para slide específico
function goToSlide(index) {
    if (index >= 0 && index < totalSlides) {
        // Esconder slide atual
        slides[currentSlideIndex].classList.remove('active');
        
        // Mostrar novo slide
        currentSlideIndex = index;
        slides[currentSlideIndex].classList.add('active');
        
        // Atualizar interface
        updateSlideCounter();
        updateNavigationButtons();
        updateSidebarActive();
        
        // Scroll para o topo do slide
        document.querySelector('.main-content').scrollTop = 0;
        
        // Reset de elementos revelados no novo slide
        resetRevealedContent();
    }
}

// Atualizar contador de slides
function updateSlideCounter() {
    currentSlideSpan.textContent = currentSlideIndex + 1;
}

// Atualizar estado dos botões de navegação
function updateNavigationButtons() {
    prevBtn.disabled = currentSlideIndex === 0;
    nextBtn.disabled = currentSlideIndex === totalSlides - 1;
    
    // Adicionar classes visuais
    if (currentSlideIndex === 0) {
        prevBtn.style.opacity = '0.5';
    } else {
        prevBtn.style.opacity = '1';
    }
    
    if (currentSlideIndex === totalSlides - 1) {
        nextBtn.style.opacity = '0.5';
    } else {
        nextBtn.style.opacity = '1';
    }
}

// Atualizar link ativo no sidebar
function updateSidebarActive() {
    sidebarLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`[data-slide="${currentSlideIndex}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Toggle do sidebar para mobile
function toggleSidebar() {
    sidebar.classList.toggle('open');
}

// Fechar sidebar
function closeSidebar() {
    sidebar.classList.remove('open');
}

// Toggle de conteúdo revelado
function toggleRevealContent(targetElement, button) {
    const isHidden = targetElement.classList.contains('hidden');
    
    if (isHidden) {
        targetElement.classList.remove('hidden');
        button.textContent = button.textContent.replace('Ver', 'Ocultar');
        
        // Animação suave de entrada
        targetElement.style.opacity = '0';
        targetElement.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            targetElement.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            targetElement.style.opacity = '1';
            targetElement.style.transform = 'translateY(0)';
        }, 10);
        
    } else {
        targetElement.classList.add('hidden');
        button.textContent = button.textContent.replace('Ocultar', 'Ver');
        
        // Reset das propriedades de animação
        targetElement.style.transition = '';
        targetElement.style.opacity = '';
        targetElement.style.transform = '';
    }
}

// Reset de conteúdo revelado ao trocar de slide
function resetRevealedContent() {
    const currentSlide = slides[currentSlideIndex];
    const revealedElements = currentSlide.querySelectorAll('.reveal-btn');
    
    revealedElements.forEach(button => {
        const targetId = button.dataset.target;
        const targetElement = document.getElementById(targetId);
        
        if (targetElement && !targetElement.classList.contains('hidden')) {
            targetElement.classList.add('hidden');
            
            // Reset do texto do botão
            if (button.textContent.includes('Ocultar')) {
                button.textContent = button.textContent.replace('Ocultar', 'Ver');
            }
            
            // Reset das propriedades de animação
            targetElement.style.transition = '';
            targetElement.style.opacity = '';
            targetElement.style.transform = '';
        }
    });
}

// Funcionalidades específicas de slide

// Slide 1 - Quebra-gelo: Animação especial para interfaces confusas
function highlightInterfaceProblems() {
    const interfaceImages = document.querySelectorAll('.interface-img');
    
    interfaceImages.forEach((img, index) => {
        setTimeout(() => {
            img.style.transform = 'scale(1.02)';
            img.style.boxShadow = '0 8px 25px rgba(255, 84, 89, 0.3)';
            img.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                img.style.transform = 'scale(1)';
                img.style.boxShadow = '';
            }, 1000);
        }, index * 500);
    });
}

// Slide 2-4 - Conceitos teóricos: Animação para exemplos
function animateConceptExamples() {
    const examples = document.querySelectorAll('.example');
    
    examples.forEach((example, index) => {
        setTimeout(() => {
            example.style.transform = 'translateY(-5px)';
            example.style.transition = 'transform 0.3s ease';
            
            setTimeout(() => {
                example.style.transform = 'translateY(0)';
            }, 800);
        }, index * 300);
    });
}

// Slide 5 - Exemplos práticos: Hover especial na galeria
function enhanceGalleryInteraction() {
    const galleryItems = document.querySelectorAll('.example-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.transition = 'all 0.3s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Adicionar animações específicas quando slides são mostrados
const slideAnimations = {
    1: highlightInterfaceProblems,
    2: animateConceptExamples,
    3: animateConceptExamples,
    4: animateConceptExamples,
    5: enhanceGalleryInteraction
};

// Executar animação específica do slide
function executeSlideAnimation(slideIndex) {
    if (slideAnimations[slideIndex]) {
        setTimeout(slideAnimations[slideIndex], 500);
    }
}

// Modificar a função goToSlide para incluir animações
const originalGoToSlide = goToSlide;
goToSlide = function(index) {
    originalGoToSlide(index);
    executeSlideAnimation(index);
};

// Funcionalidade de apresentação em tela cheia
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log(`Erro ao entrar em tela cheia: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

// Adicionar atalho F11 para tela cheia
document.addEventListener('keydown', function(e) {
    if (e.key === 'F11') {
        e.preventDefault();
        toggleFullscreen();
    }
});

// Função para imprimir ou exportar slides
function printSlides() {
    // Mostrar todos os slides temporariamente para impressão
    slides.forEach(slide => {
        slide.style.display = 'block';
        slide.style.pageBreakAfter = 'always';
    });
    
    // Esconder navegação e sidebar
    document.querySelector('.navigation-controls').style.display = 'none';
    document.querySelector('.sidebar').style.display = 'none';
    
    window.print();
    
    // Restaurar estado normal após impressão
    setTimeout(() => {
        slides.forEach((slide, index) => {
            slide.style.display = index === currentSlideIndex ? 'block' : 'none';
            slide.style.pageBreakAfter = '';
        });
        
        document.querySelector('.navigation-controls').style.display = 'flex';
        document.querySelector('.sidebar').style.display = 'block';
    }, 1000);
}

// Adicionar atalho Ctrl+P para impressão
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        printSlides();
    }
});

// Funcionalidade de auto-play (opcional para apresentação automatizada)
let autoPlayInterval;
let isAutoPlaying = false;

function startAutoPlay(intervalSeconds = 30) {
    if (isAutoPlaying) return;
    
    isAutoPlaying = true;
    autoPlayInterval = setInterval(() => {
        if (currentSlideIndex < totalSlides - 1) {
            nextSlide();
        } else {
            stopAutoPlay();
        }
    }, intervalSeconds * 1000);
}

function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
        isAutoPlaying = false;
    }
}

function toggleAutoPlay() {
    if (isAutoPlaying) {
        stopAutoPlay();
    } else {
        startAutoPlay();
    }
}

// Adicionar atalho para auto-play (A)
document.addEventListener('keydown', function(e) {
    if (e.key === 'a' || e.key === 'A') {
        toggleAutoPlay();
    }
});

// Parar auto-play se usuário navegar manualmente
const originalPreviousSlide = previousSlide;
const originalNextSlide = nextSlide;

previousSlide = function() {
    stopAutoPlay();
    originalPreviousSlide();
};

nextSlide = function() {
    stopAutoPlay();
    originalNextSlide();
};

// Indicador de progresso opcional
function createProgressIndicator() {
    const progressContainer = document.createElement('div');
    progressContainer.className = 'progress-container';
    progressContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: rgba(var(--color-brown-600-rgb), 0.1);
        z-index: 1000;
    `;
    
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.style.cssText = `
        height: 100%;
        background: var(--color-primary);
        transition: width 0.3s ease;
        width: ${((currentSlideIndex + 1) / totalSlides) * 100}%;
    `;
    
    progressContainer.appendChild(progressBar);
    document.body.appendChild(progressContainer);
    
    return progressBar;
}

// Atualizar barra de progresso
function updateProgress() {
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        progressBar.style.width = `${((currentSlideIndex + 1) / totalSlides) * 100}%`;
    }
}

// Inicializar barra de progresso
const progressBar = createProgressIndicator();

// Modificar função de navegação para atualizar progresso
const originalGoToSlideWithProgress = goToSlide;
goToSlide = function(index) {
    originalGoToSlideWithProgress(index);
    updateProgress();
};

// Log de interações para análise (opcional)
function logInteraction(action, data = {}) {
    const interaction = {
        timestamp: new Date().toISOString(),
        action: action,
        slideIndex: currentSlideIndex,
        ...data
    };
    
    // Armazenar no sessionStorage (pode ser enviado para analytics)
    const interactions = JSON.parse(sessionStorage.getItem('presentationInteractions') || '[]');
    interactions.push(interaction);
    sessionStorage.setItem('presentationInteractions', JSON.stringify(interactions));
}

// Adicionar logging às principais interações
document.addEventListener('click', function(e) {
    if (e.target.matches('.nav-btn')) {
        logInteraction('navigation', { button: e.target.id });
    } else if (e.target.matches('.reveal-btn')) {
        logInteraction('reveal_content', { target: e.target.dataset.target });
    } else if (e.target.matches('.sidebar-menu a')) {
        logInteraction('sidebar_navigation', { slide: e.target.dataset.slide });
    }
});

// Inicializar estado da apresentação
function initializePresentation() {
    updateNavigationButtons();
    updateProgress();
    
    // Executar animação do primeiro slide
    setTimeout(() => {
        executeSlideAnimation(0);
    }, 500);
}

// Chamar inicialização após setup completo
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initializePresentation, 100);
});

console.log('Apresentação de Fatores Humanos em IHC carregada!');
console.log('Atalhos disponíveis:');
console.log('- Setas/Espaço: Navegação');
console.log('- Home/End: Primeiro/Último slide');
console.log('- F11: Tela cheia');
console.log('- Ctrl+P: Imprimir');
console.log('- A: Auto-play');
console.log('- Esc: Fechar sidebar (mobile)');