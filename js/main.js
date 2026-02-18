// ========================================
// UTILITY FUNCTIONS
// ========================================

// Debounce function para otimização de performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Formatar CPF
function formatCPF(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

// Formatar telefone
function formatPhone(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .replace(/(-\d{4})\d+?$/, '$1');
}

// Validar email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validar CPF
function isValidCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
    
    let sum = 0;
    let remainder;
    
    for (let i = 1; i <= 9; i++) {
        sum += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }
    
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cpf.substring(9, 10))) return false;
    
    sum = 0;
    for (let i = 1; i <= 10; i++) {
        sum += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }
    
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cpf.substring(10, 11))) return false;
    
    return true;
}

// Mostrar notificação
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        z-index: 10001;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
    `;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.75rem;">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}" style="font-size: 1.5rem;"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================================
// HEADER & NAVIGATION
// ========================================

const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu mobile
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Fechar menu ao clicar em link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Scroll header effect
let lastScroll = 0;
window.addEventListener('scroll', debounce(() => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
}, 10));

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
}

window.addEventListener('scroll', debounce(highlightNavigation, 50));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// MODALS
// ========================================

const modalAgendamento = document.getElementById('modalAgendamento');
const modalAreaPaciente = document.getElementById('modalAreaPaciente');

// Botões que abrem modal de agendamento
const btnAgendar = document.getElementById('btnAgendar');
const btnAgendarHero = document.getElementById('btnAgendarHero');
const btnAgendarContato = document.getElementById('btnAgendarContato');
const closeAgendamento = document.getElementById('closeAgendamento');

// Botões que abrem modal área do paciente
const btnAreaPaciente = document.getElementById('btnAreaPaciente');
const closeAreaPaciente = document.getElementById('closeAreaPaciente');

// Função para abrir modal
function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Função para fechar modal
function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Event listeners para modal de agendamento
[btnAgendar, btnAgendarHero, btnAgendarContato].forEach(btn => {
    if (btn) {
        btn.addEventListener('click', () => openModal(modalAgendamento));
    }
});

closeAgendamento.addEventListener('click', () => {
    closeModal(modalAgendamento);
    resetAgendamento();
});

// Event listeners para modal área do paciente
btnAreaPaciente.addEventListener('click', () => openModal(modalAreaPaciente));
closeAreaPaciente.addEventListener('click', () => closeModal(modalAreaPaciente));

// Fechar modal clicando fora
[modalAgendamento, modalAreaPaciente].forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
            if (modal === modalAgendamento) resetAgendamento();
        }
    });
});

// Fechar modal com ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (modalAgendamento.classList.contains('active')) {
            closeModal(modalAgendamento);
            resetAgendamento();
        }
        if (modalAreaPaciente.classList.contains('active')) {
            closeModal(modalAreaPaciente);
        }
    }
});

// ========================================
// SISTEMA DE AGENDAMENTO
// ========================================

let currentStep = 1;
const totalSteps = 4;
let agendamentoData = {
    especialidade: '',
    profissional: '',
    data: '',
    horario: '',
    nomeCompleto: '',
    cpf: '',
    dataNascimento: '',
    telefone: '',
    email: '',
    observacoes: ''
};

// Dados dos profissionais por especialidade
const profissionaisPorEspecialidade = {
    'clinica-geral': [
        { nome: 'Dr. Fernando Oliveira', crm: 'CRM 67890-SP', img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80' }
    ],
    'cardiologia': [
        { nome: 'Dra. Ana Silva', crm: 'CRM 12345-SP', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80' }
    ],
    'ortopedia': [
        { nome: 'Dr. Carlos Mendes', crm: 'CRM 23456-SP', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80' }
    ],
    'pediatria': [
        { nome: 'Dra. Maria Santos', crm: 'CRM 34567-SP', img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80' }
    ],
    'ginecologia': [
        { nome: 'Dra. Juliana Costa', crm: 'CRM 56789-SP', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80' }
    ],
    'neurologia': [
        { nome: 'Dr. Roberto Lima', crm: 'CRM 45678-SP', img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80' }
    ]
};

// Horários disponíveis
const horariosDisponiveis = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30'
];

function updateSteps() {
    const steps = document.querySelectorAll('.step');
    const formSteps = document.querySelectorAll('.form-step');
    const btnVoltar = document.getElementById('btnVoltar');
    const btnProximo = document.getElementById('btnProximo');
    
    steps.forEach((step, index) => {
        if (index + 1 < currentStep) {
            step.classList.add('completed');
            step.classList.remove('active');
        } else if (index + 1 === currentStep) {
            step.classList.add('active');
            step.classList.remove('completed');
        } else {
            step.classList.remove('active', 'completed');
        }
    });
    
    formSteps.forEach((step, index) => {
        step.classList.toggle('active', index + 1 === currentStep);
    });
    
    btnVoltar.style.display = currentStep > 1 ? 'inline-flex' : 'none';
    
    if (currentStep === totalSteps) {
        btnProximo.innerHTML = 'Confirmar Agendamento <i class="fas fa-check"></i>';
    } else {
        btnProximo.innerHTML = 'Próximo <i class="fas fa-arrow-right"></i>';
    }
}

function validateStep() {
    switch (currentStep) {
        case 1:
            const especialidade = document.querySelector('input[name="especialidade"]:checked');
            if (!especialidade) {
                showNotification('Por favor, selecione uma especialidade', 'error');
                return false;
            }
            agendamentoData.especialidade = especialidade.value;
            loadProfissionais(especialidade.value);
            return true;
            
        case 2:
            const profissional = document.querySelector('input[name="profissional"]:checked');
            if (!profissional) {
                showNotification('Por favor, selecione um profissional', 'error');
                return false;
            }
            agendamentoData.profissional = profissional.value;
            return true;
            
        case 3:
            const dataConsulta = document.getElementById('dataConsulta').value;
            const horarioSelecionado = document.querySelector('.horario-btn.selected');
            
            if (!dataConsulta) {
                showNotification('Por favor, selecione uma data', 'error');
                return false;
            }
            if (!horarioSelecionado) {
                showNotification('Por favor, selecione um horário', 'error');
                return false;
            }
            
            agendamentoData.data = dataConsulta;
            agendamentoData.horario = horarioSelecionado.textContent;
            showResumo();
            return true;
            
        case 4:
            const nomeCompleto = document.getElementById('nomeCompleto').value.trim();
            const cpf = document.getElementById('cpf').value;
            const dataNascimento = document.getElementById('dataNascimento').value;
            const telefone = document.getElementById('telefone').value;
            const email = document.getElementById('email').value.trim();
            
            if (!nomeCompleto) {
                showNotification('Por favor, preencha seu nome completo', 'error');
                return false;
            }
            if (!cpf || !isValidCPF(cpf)) {
                showNotification('Por favor, insira um CPF válido', 'error');
                return false;
            }
            if (!dataNascimento) {
                showNotification('Por favor, selecione sua data de nascimento', 'error');
                return false;
            }
            if (!telefone || telefone.replace(/\D/g, '').length < 10) {
                showNotification('Por favor, insira um telefone válido', 'error');
                return false;
            }
            if (!email || !isValidEmail(email)) {
                showNotification('Por favor, insira um e-mail válido', 'error');
                return false;
            }
            
            agendamentoData.nomeCompleto = nomeCompleto;
            agendamentoData.cpf = cpf;
            agendamentoData.dataNascimento = dataNascimento;
            agendamentoData.telefone = telefone;
            agendamentoData.email = email;
            agendamentoData.observacoes = document.getElementById('observacoes').value.trim();
            
            confirmarAgendamento();
            return false; // Não avança porque confirmamos
            
        default:
            return true;
    }
}

function loadProfissionais(especialidade) {
    const profissionaisList = document.getElementById('profissionaisList');
    const profissionais = profissionaisPorEspecialidade[especialidade] || [];
    
    profissionaisList.innerHTML = profissionais.map((prof, index) => `
        <label class="profissional-option">
            <input type="radio" name="profissional" value="${prof.nome}">
            <div class="profissional-card">
                <img src="${prof.img}" alt="${prof.nome}">
                <div class="profissional-info">
                    <h4>${prof.nome}</h4>
                    <p>${prof.crm}</p>
                </div>
            </div>
        </label>
    `).join('');
}

function loadHorarios() {
    const horariosContainer = document.getElementById('horariosDisponiveis');
    horariosContainer.innerHTML = horariosDisponiveis.map(horario => `
        <button class="horario-btn" data-horario="${horario}">${horario}</button>
    `).join('');
    
    document.querySelectorAll('.horario-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.horario-btn').forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
}

function showResumo() {
    const resumo = document.getElementById('resumoAgendamento');
    const especialidadeTexto = document.querySelector(`input[name="especialidade"]:checked`)?.nextElementSibling.querySelector('span').textContent;
    
    resumo.innerHTML = `
        <h4><i class="fas fa-calendar-check"></i> Resumo do Agendamento</h4>
        <p><strong>Especialidade:</strong> ${especialidadeTexto}</p>
        <p><strong>Profissional:</strong> ${agendamentoData.profissional}</p>
        <p><strong>Data:</strong> ${formatarData(agendamentoData.data)}</p>
        <p><strong>Horário:</strong> ${agendamentoData.horario}</p>
    `;
}

function formatarData(data) {
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
}

function confirmarAgendamento() {
    // Simula confirmação do agendamento
    showNotification('Agendamento realizado com sucesso! Você receberá um e-mail de confirmação.', 'success');
    
    setTimeout(() => {
        closeModal(modalAgendamento);
        resetAgendamento();
    }, 2000);
}

function resetAgendamento() {
    currentStep = 1;
    agendamentoData = {
        especialidade: '',
        profissional: '',
        data: '',
        horario: '',
        nomeCompleto: '',
        cpf: '',
        dataNascimento: '',
        telefone: '',
        email: '',
        observacoes: ''
    };
    
    // Limpar inputs
    document.querySelectorAll('input[type="radio"]').forEach(input => input.checked = false);
    document.getElementById('dataConsulta').value = '';
    document.getElementById('nomeCompleto').value = '';
    document.getElementById('cpf').value = '';
    document.getElementById('dataNascimento').value = '';
    document.getElementById('telefone').value = '';
    document.getElementById('email').value = '';
    document.getElementById('observacoes').value = '';
    
    updateSteps();
}

// Event listeners para navegação do agendamento
document.getElementById('btnProximo').addEventListener('click', () => {
    if (validateStep()) {
        if (currentStep < totalSteps) {
            currentStep++;
            updateSteps();
        }
    }
});

document.getElementById('btnVoltar').addEventListener('click', () => {
    if (currentStep > 1) {
        currentStep--;
        updateSteps();
    }
});

// Configurar data mínima para agendamento (hoje)
const dataConsulta = document.getElementById('dataConsulta');
const hoje = new Date().toISOString().split('T')[0];
dataConsulta.min = hoje;

// Carregar horários quando data for selecionada
dataConsulta.addEventListener('change', loadHorarios);

// Formatação de inputs
document.getElementById('cpf').addEventListener('input', function(e) {
    e.target.value = formatCPF(e.target.value);
});

document.getElementById('telefone').addEventListener('input', function(e) {
    e.target.value = formatPhone(e.target.value);
});

// Inicializar steps
updateSteps();

// ========================================
// ÁREA DO PACIENTE
// ========================================

const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(`tab${targetTab.charAt(0).toUpperCase() + targetTab.slice(1)}`).classList.add('active');
    });
});

// Login
document.getElementById('btnLogin').addEventListener('click', () => {
    const usuario = document.getElementById('loginUsuario').value.trim();
    const senha = document.getElementById('loginSenha').value;
    
    if (!usuario) {
        showNotification('Por favor, insira seu CPF ou e-mail', 'error');
        return;
    }
    
    if (!senha) {
        showNotification('Por favor, insira sua senha', 'error');
        return;
    }
    
    // Simula login
    showNotification('Login realizado com sucesso!', 'success');
    setTimeout(() => {
        closeModal(modalAreaPaciente);
    }, 1500);
});

// Cadastro
document.getElementById('btnCadastrar').addEventListener('click', () => {
    const nome = document.getElementById('cadastroNome').value.trim();
    const cpf = document.getElementById('cadastroCpf').value;
    const dataNasc = document.getElementById('cadastroDataNasc').value;
    const email = document.getElementById('cadastroEmail').value.trim();
    const telefone = document.getElementById('cadastroTelefone').value;
    const senha = document.getElementById('cadastroSenha').value;
    const confirmarSenha = document.getElementById('cadastroConfirmarSenha').value;
    const aceitarTermos = document.getElementById('aceitarTermos').checked;
    
    if (!nome) {
        showNotification('Por favor, preencha seu nome completo', 'error');
        return;
    }
    
    if (!cpf || !isValidCPF(cpf)) {
        showNotification('Por favor, insira um CPF válido', 'error');
        return;
    }
    
    if (!dataNasc) {
        showNotification('Por favor, selecione sua data de nascimento', 'error');
        return;
    }
    
    if (!email || !isValidEmail(email)) {
        showNotification('Por favor, insira um e-mail válido', 'error');
        return;
    }
    
    if (!telefone || telefone.replace(/\D/g, '').length < 10) {
        showNotification('Por favor, insira um telefone válido', 'error');
        return;
    }
    
    if (!senha || senha.length < 6) {
        showNotification('A senha deve ter no mínimo 6 caracteres', 'error');
        return;
    }
    
    if (senha !== confirmarSenha) {
        showNotification('As senhas não coincidem', 'error');
        return;
    }
    
    if (!aceitarTermos) {
        showNotification('Por favor, aceite os termos de uso', 'error');
        return;
    }
    
    // Simula cadastro
    showNotification('Cadastro realizado com sucesso! Você já pode fazer login.', 'success');
    setTimeout(() => {
        document.querySelector('.tab-btn[data-tab="login"]').click();
    }, 1500);
});

// Formatação de inputs do cadastro
document.getElementById('cadastroCpf').addEventListener('input', function(e) {
    e.target.value = formatCPF(e.target.value);
});

document.getElementById('cadastroTelefone').addEventListener('input', function(e) {
    e.target.value = formatPhone(e.target.value);
});

document.getElementById('cadastroCelular').addEventListener('input', function(e) {
    e.target.value = formatPhone(e.target.value);
});

// ========================================
// CAROUSEL DE AVALIAÇÕES
// ========================================

let currentSlide = 0;
const track = document.getElementById('avaliacoesTrack');
const slides = document.querySelectorAll('.avaliacao-card');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('carouselDots');

// Criar dots
slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
    dot.setAttribute('aria-label', `Ir para avaliação ${index + 1}`);
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.carousel-dot');

function updateCarousel() {
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateCarousel();
}

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

// Auto-play do carousel
let autoplayInterval = setInterval(nextSlide, 5000);

// Pausar auto-play ao interagir
[prevBtn, nextBtn, ...dots].forEach(el => {
    el.addEventListener('click', () => {
        clearInterval(autoplayInterval);
        autoplayInterval = setInterval(nextSlide, 5000);
    });
});

// Pausar auto-play ao passar mouse
const avaliacoesContainer = document.querySelector('.avaliacoes-container');
avaliacoesContainer.addEventListener('mouseenter', () => {
    clearInterval(autoplayInterval);
});

avaliacoesContainer.addEventListener('mouseleave', () => {
    autoplayInterval = setInterval(nextSlide, 5000);
});

// Swipe support para mobile
let touchStartX = 0;
let touchEndX = 0;

track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        nextSlide();
    }
    if (touchEndX > touchStartX + 50) {
        prevSlide();
    }
}

// ========================================
// SCROLL TO TOP BUTTON
// ========================================

const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', debounce(() => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}, 100));

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// LAZY LOADING DE IMAGENS
// ========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src') || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });
    
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// ANIMAÇÕES DE SCROLL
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

// Animar elementos ao entrar na viewport
document.querySelectorAll('.servico-card, .colaborador-card, .valor-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// ========================================
// INICIALIZAÇÃO
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Highlight da navegação
    highlightNavigation();
    
    // Adicionar animação CSS para notificações
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    console.log('🏥 Clínica Saúde & Bem-Estar - Sistema inicializado com sucesso!');
});

// ========================================
// PREVENÇÃO DE ERROS
// ========================================

window.addEventListener('error', (e) => {
    console.error('Erro capturado:', e.error);
});

// Service Worker para performance (opcional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Pode ser implementado para cache de recursos
        console.log('Service Worker disponível');
    });
}
