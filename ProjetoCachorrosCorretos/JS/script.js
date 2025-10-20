// Pega todos os elementos do HTML relacionados ao login e registro
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const showRegister = document.getElementById("show-register"); // link "Criar conta"
const showLogin = document.getElementById("show-login");       // link "Já tem conta?"
const authFormWrapper = document.querySelector(".auth-form-wrapper"); // wrapper que permite animação das transições

// Ao carregar a página, mostra o login e esconde o registro
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("fade-in"); // efeito de fade ao carregar
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
});

// Função para mostrar notificações na tela (sucesso ou erro)
function showNotification(message, type = 'success') {
    const container = document.getElementById('notification-container');
    const notification = document.createElement('div');
    notification.className = `notification ${type}`; // 'success' ou 'error'
    notification.textContent = message;

    container.appendChild(notification);

    // Remove a notificação após 3 segundos
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Função que troca entre os formulários de login e registro com animação
function switchForms(hideForm, showForm) {
    authFormWrapper.style.opacity = '0';
    authFormWrapper.style.transform = 'translateY(-10px)';
    setTimeout(() => {
        hideForm.classList.add("hidden");   // esconde o formulário atual
        showForm.classList.remove("hidden"); // mostra o outro formulário
        authFormWrapper.style.opacity = '1';
        authFormWrapper.style.transform = 'translateY(0)';
    }, 200); // delay para permitir animação suave
}

// Clique no link "Criar conta" para alternar para registro
showRegister.addEventListener("click", e => {
    e.preventDefault();
    switchForms(loginForm, registerForm);
});

// Clique no link "Já tem conta?" para alternar para login
showLogin.addEventListener("click", e => {
    e.preventDefault();
    switchForms(registerForm, loginForm);
});

// Registro de usuário
registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Pega valores dos inputs
    const name = document.getElementById("register-name").value.trim();
    const lastname = document.getElementById("register-lastname").value.trim();
    const email = document.getElementById("register-username").value.trim();
    const password = document.getElementById("register-password").value;

    // Valida se todos os campos foram preenchidos
    if (!name || !lastname || !email || !password) {
        showNotification("Preencha todos os campos", "error");
        return;
    }

    // Valida tamanho da senha
    if (password.length < 6) {
        showNotification("A senha deve ter pelo menos 6 caracteres", "error");
        return;
    }

    // Busca usuários já cadastrados no localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const emailExists = users.some(user => user.email === email);

    // Verifica se o email já existe
    if (emailExists) {
        showNotification("Este e-mail já está em uso", "error");
        return;
    }

    // "Hash" simples da senha (simples, apenas para exemplo)
    const hashedPassword = "hashed_" + password;

    // Adiciona novo usuário e salva no localStorage
    users.push({ name, lastname, email, password: hashedPassword });
    localStorage.setItem("users", JSON.stringify(users));

    // Reseta formulário, volta para login e mostra notificação de sucesso
    registerForm.reset();
    switchForms(registerForm, loginForm);
    showNotification("Cadastro realizado com sucesso");
});

// Login de usuário
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    // Busca usuários no localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const hashedPassword = "hashed_" + password;

    // Procura usuário válido com email e senha
    const user = users.find(u => u.email === email && u.password === hashedPassword);

    if (user) {
        // Se válido, salva o usuário atual no localStorage e redireciona para dashboard
        localStorage.setItem("currentUser", JSON.stringify(user));
        document.body.classList.remove("fade-in"); // efeito de saída
        setTimeout(() => { window.location.href = "dashboard.html"; }, 300);
    } else {
        // Se inválido, mostra notificação de erro
        showNotification("Dados inseridos incorretos", "error");
    }
});
