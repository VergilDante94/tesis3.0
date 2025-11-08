// Inicializar sistema de notificaciones
document.addEventListener('DOMContentLoaded', function() {
    // Verificar autenticación
    verificarAutenticacion().then(() => {
        // Iniciar el sistema de notificaciones si el usuario está autenticado
        if (auth.estaAutenticado()) {
            console.log('Sistema de notificaciones iniciado');
        }
    });
    
    // Limpiar el intervalo de notificaciones al cerrar o recargar la página
    window.addEventListener('beforeunload', function() {
        // detenerNotificaciones();
    });
});

window.decodeJWT = function(token) {
    try {
        let base64Url = token.split('.')[1];
        let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        let jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
    } catch (e) {
        return null;
    }
}; 