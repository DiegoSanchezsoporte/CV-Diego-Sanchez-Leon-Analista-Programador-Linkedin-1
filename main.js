/**
 * main.js - Funcionalidades mínimas para el CV de Diego Sánchez León
 */

/**
 * Copia texto al portapapeles y muestra un mensaje de feedback
 * @param {string} text - Contenido a copiar
 * @param {string} feedbackId - ID del elemento que muestra el feedback
 */
function copyToClipboard(text, feedbackId) {
    navigator.clipboard.writeText(text).then(() => {
        const feedback = document.getElementById(feedbackId);
        feedback.classList.add('show');
        
        // Ocultar el feedback después de 2 segundos
        setTimeout(() => {
            feedback.classList.remove('show');
        }, 2000);
    }).catch(err => {
        console.error('Error al copiar al portapapeles: ', err);
    });
}

// Log adicional para recruiters en consola
console.log("%cDiego Sánchez León - Analista Programador", "color: #1a73e8; font-size: 20px; font-weight: bold;");
console.log("¡Gracias por revisar mi perfil! Estoy disponible para nuevas oportunidades.");
