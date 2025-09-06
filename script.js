document.addEventListener('DOMContentLoaded', (event) => {
    const elementoBienvenida = document.getElementById('bienvenida');
    if (elementoBienvenida) {
        elementoBienvenida.textContent = '¡Este mensaje fue añadido con JavaScript! ✨';
    }
});