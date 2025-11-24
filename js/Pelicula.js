class Pelicula {
    constructor(id, titulo, imagen, descripcion) {
        const MAX_CARACTERES_DESCRIPCION = 100;

        this.id = id;
        this.titulo = titulo;
        this.imagen = imagen ? `https://image.tmdb.org/t/p/w500${imagen}` : '/images/default.png';
        this.descripcion = typeof descripcion === 'string' && descripcion.length > MAX_CARACTERES_DESCRIPCION
            ? descripcion.slice(0, MAX_CARACTERES_DESCRIPCION) + '...'
            : descripcion || 'Descripción no disponible';
    }

    estaEnFavoritos() {
        const favoritos = obtenerDeLocalStorage('favoritos');
        return Array.isArray(favoritos) && favoritos.includes(this.id);
    }

    mostrar() {
        const enFavoritos = this.estaEnFavoritos();
        return `
            <div class="card">
                <a href="detalle.html?id=${this.id}">
                    <img src="${this.imagen}" alt="${this.titulo}" onerror="this.onerror=null; this.src='/images/default.png';">
                </a>
                <h3>${this.titulo}</h3>
                <p>${this.descripcion}</p>
                <button onclick="favoritos(${this.id}, '${this.titulo}')" aria-label="${enFavoritos ? 'Eliminar de favoritos' : 'Agregar a favoritos'}">
                    ${enFavoritos ? ' Quitar de favoritos' : '❤️ Agregar a Favoritos'}
                </button>
            </div>
        `;
    }
}




