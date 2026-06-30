// Aguarda o carregamento completo do DOM antes de executar
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. ALTERNÂNCIA DE TEMA (CLARO/ESCURO)
    const themeBtn = document.getElementById("toggle-theme");
    
    themeBtn.addEventListener("click", function() {
        // Alterna a classe dark-theme no elemento body
        document.body.classList.toggle("dark-theme");
    });

    // 2. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
    const contactForm = document.getElementById("contact-form");

    contactForm.addEventListener("submit", function(event) {
        // Impede o envio real/recarregamento da página
        event.preventDefault();

        // Captura os valores dos inputs
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        // Validação de campos vazios
        if (nome === "" || email === "" || mensagem === "") {
            alert("Por favor, preencha todos os campos obrigatórios antes de enviar.");
            return;
        }

        // Validação simples do formato de e-mail (Regex)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Por favor, insira um endereço de e-mail válido (ex@dominio.com).");
            return;
        }

        // Simulação de Envio com sucesso
        alert("Mensagem enviada com sucesso! Obrigado pelo contato.");
        
        // Limpa os campos do formulário após o sucesso
        contactForm.reset();
    });
});