// Espera a que todo el contenido del HTML se cargue
document.addEventListener('DOMContentLoaded', function() {
    // Seleccionar elementos del DOM
    const form = document.querySelector('form');
    const nombreInput = document.getElementById('nombre');
    const apellidoInput = document.getElementById('apellido');
    const passwordInput = document.getElementById('contraseña');
    const comentarioInput = document.getElementById('comentario');
    const messageContainer = document.getElementById('message-container');

    // Escuchador para el envío del formulario
    form.addEventListener('submit', function(event) {
        // Prevenir el envío por defecto para poder validar
        event.preventDefault();

        // Reiniciar mensajes de error
        clearErrors();

        let isValid = true;

        // --- VALIDACIONES ---
        if (nombreInput.value.trim() === '') {
            displayError(nombreInput, 'El nombre es obligatorio.');
            isValid = false;
        }

        if (passwordInput.value.trim().length < 6) {
            displayError(passwordInput, 'La contraseña debe tener al menos 6 caracteres.');
            isValid = false;
        }

        // Si el formulario no es válido, detenerse aquí.
        if (!isValid) {
            displayMessage('Por favor, corrige los errores.', 'error');
            return;
        } else {
            // Si todo es válido, mostrar mensaje de éxito y limpiar el formulario.
            displayMessage('¡Formulario enviado con éxito!', 'success');
            form.reset(); // Limpiar el formulario después de un envío exitoso
        }
    });

    // Mejora: Permite enviar el formulario con Ctrl+Enter desde el área de texto
    comentarioInput.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            form.requestSubmit();
        }
    });

    // --- FUNCIONES AUXILIARES ---

    function displayError(inputElement, message) {
        const errorElement = document.createElement('div');
        errorElement.className = 'message error'; // Usamos las clases CSS que ya tienes
        errorElement.style.color = 'red';
        errorElement.style.backgroundColor = 'transparent';
        errorElement.style.border = 'none';
        errorElement.style.textAlign = 'left';
        errorElement.style.padding = '0';
        errorElement.style.marginBottom = '10px';
        errorElement.textContent = message;
        inputElement.parentNode.insertBefore(errorElement, inputElement.nextSibling);
    }

    function clearErrors() {
        messageContainer.innerHTML = '';
        document.querySelectorAll('.message.error').forEach(e => e.remove());
    }

    function displayMessage(message, type) {
        messageContainer.innerHTML = `<div class="message ${type}">${message}</div>`;
    }
});