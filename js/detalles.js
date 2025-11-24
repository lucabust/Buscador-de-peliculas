const API_KEY = '69c2b0ccaa6386a8659fc4a348d1d99c';

function detallesPelicula(id) {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=es-ES`)
        .then(resp => resp.json())
        .then(data => {
            console.log(data);
            const detalleDIV = document.getElementById('detalle');
            const generos = data.genres.map(p => p.name).join(', ');
            const companias = data.production_companies.map(a => a.name).join(', ');
            const paises = data.production_countries.map(s => s.name).join(', ');

            detalleDIV.innerHTML = `
                <div class="card">
                    <img src="https://image.tmdb.org/t/p/w500${data.poster_path}" alt="${data.title}">
                    <h3>${data.title}</h3>
                    <p>${data.overview}</p>
                    <p><strong>Título Original:</strong> ${data.original_title}</p>
                    <p><strong>Fecha de Lanzamiento:</strong> ${data.release_date}</p>
                    <p><strong>Género:</strong> ${generos}</p>
                    <p><strong>Idioma:</strong> ${data.original_language.toUpperCase()}</p>
                </div>
            `;
        })
        .catch(error => {
            console.error('Error al encontrar la película:', error);
            document.getElementById('resultados').innerHTML = '<p>Error al cargar los detalles de la película</p>';
        });
}

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id) {
        detallesPelicula(id);
    }
});
