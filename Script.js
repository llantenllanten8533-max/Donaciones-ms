// Animación simple al cargar la página
document.addEventListener("DOMContentLoaded", function() {
    document.body.style.opacity = 0;
    setTimeout(() => {
        document.body.style.transition = "opacity 0.8s";
        document.body.style.opacity = 1;
    }, 100);
});

// Validación formulario
const form = document.getElementById("contactForm");

if(form){
    form.addEventListener("submit", function(e){
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if(name.length < 3){
            formMessage.textContent = "El nombre debe tener al menos 3 caracteres.";
            formMessage.style.color = "red";
            return;
        }

        if(!email.includes("@")){
            formMessage.textContent = "Correo electrónico no válido.";
            formMessage.style.color = "red";
            return;
        }

        if(message.length < 10){
            formMessage.textContent = "El mensaje debe tener al menos 10 caracteres.";
            formMessage.style.color = "red";
            return;
        }

        formMessage.textContent = "Mensaje enviado correctamente ✔";
        formMessage.style.color = "green";
        form.reset();
    });
}