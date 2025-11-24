function guardarEnLocalStorage(nombreClave, data) {
    localStorage.setItem(nombreClave, JSON.stringify(data));
}

function obtenerDeLocalStorage(nombreClave) {
    return JSON.parse(localStorage.getItem(nombreClave)) || [];
}

function favoritos(id, nombre) {
    let favoritos = obtenerDeLocalStorage('favoritos');
    if (!favoritos) {
        favoritos = [];
    }

    if (favoritos.includes(id)) {
        favoritos = favoritos.filter(fav => fav !== id);
    } else {
        favoritos.push(id);
        alert(`${nombre} se agregó a favoritos`);
    }

    guardarEnLocalStorage('favoritos', favoritos);
    
    if (window.location.pathname.includes('favoritos')) {
        mostrarFavoritos();
    }
}
/*agregado*/
function actualizarContadorFavoritos() {
    const favoritos = obtenerDeLocalStorage('favoritos');
    document.getElementById('ContadorFavoritos').textContent = favoritos.length;
}

document.addEventListener('DOMContentLoaded', () => {
    actualizarContadorFavoritos();

    document.getElementById('favoritosBtn').addEventListener('click', () => {
        window.location.href = 'favoritos.html';
    });
});

