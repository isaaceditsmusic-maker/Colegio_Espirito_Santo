document.addEventListener('DOMContentLoaded', () => {
    // 1. Menu Hambúrguer Responsivo
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.textContent = '☰';
            });
        });
    }

    // 2. Validação e Execução do Cadastro / Pré-Inscrição
    const cadastroForm = document.getElementById('cadastroForm');
    if (cadastroForm) {
        cadastroForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const nome = document.getElementById('nome');
            const senha = document.getElementById('senha');
            const confirmaSenha = document.getElementById('confirmaSenha');

            if (nome && nome.value.trim() === '') {
                showError('nome', 'O nome completo é obrigatório.');
                isValid = false;
            } else if (nome) {
                clearError('nome');
            }

            if (senha && senha.value.length < 6) {
                showError('senha', 'A palavra-passe deve ter pelo menos 6 caracteres.');
                isValid = false;
            } else if (senha) {
                clearError('senha');
            }

            if (senha && confirmaSenha && senha.value !== confirmaSenha.value) {
                showError('confirmaSenha', 'As palavras-passe não coincidem.');
                isValid = false;
            } else if (confirmaSenha) {
                clearError('confirmaSenha');
            }

            if (isValid) {
                const successMsg = document.getElementById('successMessage');
                if (successMsg) {
                    successMsg.style.display = 'block';
                    successMsg.innerText = 'Registo efetuado com sucesso! A redirecionar para o login...';
                }
                
                // Simular salvamento no localStorage para teste imediato
                localStorage.setItem('alunoCadastrado', nome ? nome.value : 'Novo Aluno');

                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            }
        });
    }

    // 3. Sistema de Login Interativo
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const processo = document.getElementById('processo').value.trim();
            const password = document.getElementById('password').value.trim();

            if (processo !== '' && password !== '') {
                // Guarda a sessão e redireciona para o portal
                localStorage.setItem('alunoLogado', processo);
                window.location.href = 'portal.html';
            } else {
                alert('Por favor, preencha o número de processo e a palavra-passe.');
            }
        });
    }

    // 4. Filtros Dinâmicos da Galeria
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('btn-primary');
                    b.classList.add('btn-outline');
                });
                btn.classList.remove('btn-outline');
                btn.classList.add('btn-primary');

                const filter = btn.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    if (filter === 'all' || item.classList.contains(filter)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    setupLightbox();
});

// Funções Auxiliares de Erros
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) {
        let errorEl = field.nextElementSibling;
        if (!errorEl || !errorEl.classList.contains('error-message')) {
            errorEl = document.createElement('div');
            errorEl.className = 'error-message';
            field.parentNode.insertBefore(errorEl, field.nextSibling);
        }
        errorEl.innerText = message;
        errorEl.style.display = 'block';
        field.style.borderColor = '#EF4444';
    }
}

function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    if (field) {
        const errorEl = field.nextElementSibling;
        if (errorEl && errorEl.classList.contains('error-message')) {
            errorEl.style.display = 'none';
        }
        field.style.borderColor = 'var(--gray-light)';
    }
}

// Lightbox
function setupLightbox() {
    const galleryImages = document.querySelectorAll('.gallery-item img');
    if (galleryImages.length === 0) return;

    const modal = document.createElement('div');
    modal.style.cssText = `
        display: none; position: fixed; z-index: 2000; top: 0; left: 0;
        width: 100%; height: 100%; background-color: rgba(0, 0, 0, 0.85);
        justify-content: center; align-items: center; padding: 20px;
    `;

    const modalImg = document.createElement('img');
    modalImg.style.cssText = `max-width: 90%; max-height: 85vh; border-radius: 8px;`;

    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `position: absolute; top: 20px; right: 35px; color: #fff; font-size: 40px; cursor: pointer;`;

    modal.appendChild(closeBtn);
    modal.appendChild(modalImg);
    document.body.appendChild(modal);

    galleryImages.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            modal.style.display = 'flex';
            modalImg.src = img.src;
        });
    });

    closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
}