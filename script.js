// Interacción básica
document.getElementById('btn-info').addEventListener('click', function() {
    alert('¡Gracias por tu interés en las energías renovables! Pronto te daremos más detalles.');
});

// Suavizado de scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue

    // Referencias a los campos
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const mensaje = document.getElementById('mensaje');
    const status = document.getElementById('form-status');

    let esValido = true;

    // Reiniciar mensajes de error
    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

    // Validación de Nombre
    if (nombre.value.trim() === "") {
        document.getElementById('error-nombre').textContent = "Por favor, dinos tu nombre.";
        esValido = false;
    }

    // Validación de Email (Uso de una expresión regular básica)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        document.getElementById('error-email').textContent = "Introduce un correo electrónico válido.";
        esValido = false;
    }

    // Validación de Mensaje
    if (mensaje.value.trim().length < 10) {
        document.getElementById('error-mensaje').textContent = "El mensaje debe tener al menos 10 caracteres.";
        esValido = false;
    }

    // Resultado final
    if (esValido) {
        status.textContent = "¡Enviando datos...!";
        status.className = "success-text";

        // Simulamos un envío exitoso
        setTimeout(() => {
            status.textContent = "¡Gracias! Nos pondremos en contacto contigo pronto.";
            this.reset(); // Limpia el formulario
        }, 1500);
    } else {
        status.textContent = "";
    }
});
