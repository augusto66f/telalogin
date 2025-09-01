document.addEventListener("DOMContentLoaded", function() {
    console.log("Script carregado!"); // Debug
    
    const form = document.getElementById("loginForm");
    const emailInput = document.getElementById("emailInput");
    const passwordInput = document.getElementById("passwordInput");
    const container = document.querySelector('.container');
    const alertMessage = document.getElementById('alertMessage');
    const alertClose = document.querySelector('.alert-close');

    const admins = [
        { email: "admin@exemplo.com", password: "123456" },
        { email: "usuario@exemplo.com", password: "senha123" }
    ];

    // Função para mostrar alerta
    function showAlert(message, type) {
        console.log("Mostrando alerta:", message); // Debug
        
        const alertText = alertMessage.querySelector('.alert-text');
        const alertIcon = alertMessage.querySelector('.alert-icon');
        
        alertText.textContent = message;
        
        // Remove classes
        alertMessage.classList.remove('success', 'show');
        
        // Adiciona classe do tipo
        if (type === 'success') {
            alertMessage.classList.add('success');
            alertIcon.className = 'bx bx-check-circle alert-icon';
        } else {
            alertIcon.className = 'bx bx-error alert-icon';
        }
        
        // Mostra o alerta
        alertMessage.classList.add('show');
        
        // Auto-hide para erros
        if (type !== 'success') {
            setTimeout(function() {
                alertMessage.classList.remove('show');
            }, 4000);
        }
    }

    // Função para fechar alerta
    function closeAlert() {
        alertMessage.classList.remove('show');
    }

    // Função shake
    function shakeContainer() {
        container.classList.add('shake');
        setTimeout(function() {
            container.classList.remove('shake');
        }, 500);
    }

    // Event listener para fechar alerta
    if (alertClose) {
        alertClose.addEventListener('click', closeAlert);
    }

    // Event listener do form
    if (form) {
        form.addEventListener("submit", function(e) {
            console.log("Submit clicado!"); // Debug
            e.preventDefault();

            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();

            console.log("Email:", email, "Senha:", password); // Debug

            // Verifica campos vazios
            if (!email || !password) {
                showAlert("Por favor, preencha todos os campos!", 'error');
                shakeContainer();
                return;
            }

            // Verifica credenciais
            const user = admins.find(function(u) {
                return u.email === email && u.password === password;
            });

            if (user) {
                showAlert("Login realizado com sucesso!", 'success');
                setTimeout(function() {
                    // window.location.href = "admin.html"; // Descomente quando tiver a página
                    alert("Redirecionaria para admin.html"); // Temporário
                }, 2000);
            } else {
                showAlert("Usuário ou senha inválidos!", 'error');
                shakeContainer();
                passwordInput.value = '';
                passwordInput.focus();
            }
        });
    }

    // Fechar alerta ao digitar
    if (emailInput) {
        emailInput.addEventListener('input', closeAlert);
    }
    if (passwordInput) {
        passwordInput.addEventListener('input', closeAlert);
    }

    console.log("Script configurado!"); // Debug
});