const API_KEY = '69c2b0ccaa6386a8659fc4a348d1d99c'
document.getElementById('buscarBtn').addEventListener('click', () => {
    const nombre = document.getElementById('buscador').value.toLowerCase();
    buscarPeliculaPorNombre(nombre);
});
 
function buscarPeliculaPorNombre(nombre) {
    fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${nombre}`)
        .then(response => { 
            if (!response.ok) throw new Error('Pelicula no encontrada');
            return response.json();
        })
        .then(data => {
            console.log(data.results);
            const pelicula = data.results.map(p => new Pelicula(p.id, p.title, `https://image.tmdb.org/t/p/w500${p.poster_path}`, p.overview));
            document.getElementById('resultados').innerHTML =pelicula.map(p => p.mostrar()).join()
        })
        .catch(error => {
            console.error(error);
            document.getElementById('resultados').innerHTML = `<p>${error.message}</p>`;
        });
}

function obtenerPeliculasPorGenero(genero) {
    fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genero}`)
        .then(response => {
            if (!response.ok) throw new Error(`No se pudo encontrar el genero: ${genero}`);
            return response.json();
        })
       
        .then(data => {
            console.log(data.results)
            const listaPeliculas = data.results.map(p => new Pelicula(p.id, p.title, `https://image.tmdb.org/t/p/w500${p.poster_path}`, p.overview)) ;
            document.getElementById('resultados').innerHTML = listaPeliculas.map(p => p.mostrar()).join('');
        })
        .catch(error => {
            console.error('Error al obtener las Peliculas:', error);
            document.getElementById('resultados').innerHTML = `<p>${error.message}</p>`;
        });
}

function mostrarFavoritos() {
    const favoritos = obtenerDeLocalStorage('favoritos');
    const favoritosPromesas = favoritos.map(id =>
        fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`).then(resp => resp.json())
    );

    Promise.all(favoritosPromesas)
        .then(favoritos => {
            console.log(favoritos);
            const listaPeliculas = favoritos.map(p=> new Pelicula (p.id, p.title, `https://image.tmdb.org/t/p/w500${p.poster_path}`, p.overview));
            document.getElementById('resultados').innerHTML = listaPeliculas.map(p => p.mostrar()).join('');
        })
        .catch(error => {
            console.error('Error al cargar favoritos:', error);
            document.getElementById('resultados').innerHTML = '<p>Error al cargar favoritos</p>';
        });
}

window.onload = () => {
    const params = new URLSearchParams(window.location.search);
    const genero = params.get('genero');
    console.log("Genero de Pelicula seleccionado:", genero); 
    if (genero) {
        obtenerPeliculasPorGenero(genero);
    } else if (window.location.pathname.includes('favoritos')) {
        mostrarFavoritos();
    }
};

/*agregado*/ 
function mostrarFavoritos(){
    const favoritosIds = obtenerDeLocalStorage('favoritos');
    const favoritosPromesas = favoritosIds.map(id =>
        fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`).then(resp => resp.json())
    );

    Promise.all(favoritosPromesas)
    .then(favoritos => {
        const listaPeliculas = favoritos.map(p => new Pelicula(
            p.id,
            p.original_title,
            `https://image.tmdb.org/t/p/w500${p.poster_path}`,
            p.overview
        ));
        document.getElementById('resultados').innerHTML = listaPeliculas.map(p => p.mostrar()).join('');
    })
    .catch(error => {
        console.error('Error al cargar favoritos:', error);
        document.getElementById('resultados').innerHTML = '<p>Error al cargar Favoritos</p>';
    });

}
