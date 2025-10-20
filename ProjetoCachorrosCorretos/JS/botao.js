// Pega o botão de alternar tema pelo ID
const btn = document.getElementById("theme-toggle")

// Função que aplica o tema (claro ou escuro)
function applyTheme(t) {
    if (t === "dark") {
        // Se for tema escuro, adiciona a classe 'dark-theme' no body
        document.body.classList.add("dark-theme")
        // Pega o ícone dentro do botão e troca para a lua
        const i = btn.querySelector("i")
        if (i) i.className = "fas fa-moon" // ícone de lua
    } else {
        // Se for tema claro, remove a classe 'dark-theme'
        document.body.classList.remove("dark-theme")
        // Troca o ícone para o sol
        const i = btn.querySelector("i")
        if (i) i.className = "fas fa-sun" // ícone de sol
    }
}

// Pega o tema salvo no navegador (localStorage) para lembrar a escolha do usuário
const saved = localStorage.getItem("theme")
// Aplica o tema salvo ou, se não existir, aplica o tema claro como padrão
applyTheme(saved || "light")

// Se o botão existir, adiciona o evento de clique
if (btn) {
    btn.addEventListener("click", () => {
        // Alterna a classe 'dark-theme' no body, retorna true se ativou
        const isDark = document.body.classList.toggle("dark-theme")
        // Salva a escolha do usuário no navegador
        localStorage.setItem("theme", isDark ? "dark" : "light")
        // Atualiza o ícone do botão de acordo com o tema atual
        const i = btn.querySelector("i")
        if (i) i.className = isDark ? "fas fa-moon" : "fas fa-sun"
    })
}