function showMessage() {
    const message = document.getElementById('message');
    message.classList.remove('hidden');
    message.classList.add('show');
    
    // Opcional: ocultar el mensaje después de 3 segundos
    setTimeout(() => {
        message.classList.remove('show');
        message.classList.add('hidden');
    }, 3000);
}

// Animación adicional al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    const card = document.querySelector('.card');
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        card.style.transition = 'all 0.6s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
});