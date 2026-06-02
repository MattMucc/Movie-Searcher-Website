const API_KEY = "ad836ebc";
const BASE_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;
 
const moviePage = document.getElementById("movie-page");
const movieStatus = document.getElementById("movie-status");
const imdbID = localStorage.getItem("imdbID");
 
async function loadMovie() {
    if (!imdbID) {
        movieStatus.textContent = "No movie selected. Go back and search for one!";
        return;
    }
 
    const movies = await fetch(`${BASE_URL}&i=${imdbID}&plot=full`);
    const movieData = await movies.json();
    if (movieData.Response === "True") {
        renderMovie(movieData);
    } else {
        movieStatus.textContent = "Could not load movie details.";
    }
}
 
function renderMovie(movie) {
    moviePage.innerHTML = `
        <div class="movie-detail">
            <div class="movie-detail__poster-col">
                ${movie.Poster !== "N/A"
                    ? `<img class="movie-detail__poster" src="${movie.Poster}" alt="${movie.Title} poster">`
                    : `<div class="movie-card__poster--fallback movie-detail__poster">No Image</div>`
                }
            </div>
            <div class="movie-detail__info-col">
                <h1 class="movie-detail__title">${movie.Title}</h1>
                <div class="movie-detail__tags">
                    <span class="movie-detail__tag">${movie.Year}</span>
                    <span class="movie-detail__tag">${movie.Rated}</span>
                    <span class="movie-detail__tag">${movie.Runtime}</span>
                    <span class="movie-detail__tag">${movie.Genre}</span>
                </div>
                <p class="movie-detail__plot">${movie.Plot}</p>
                <div class="movie-detail__meta">
                    <div class="movie-detail__row">
                        <span class="movie-detail__label">Director</span>
                        <span class="movie-detail__value">${movie.Director}</span>
                    </div>
                    <div class="movie-detail__row">
                        <span class="movie-detail__label">Cast</span>
                        <span class="movie-detail__value">${movie.Actors}</span>
                    </div>
                    <div class="movie-detail__row">
                        <span class="movie-detail__label">Language</span>
                        <span class="movie-detail__value">${movie.Language}</span>
                    </div>
                    <div class="movie-detail__row">
                        <span class="movie-detail__label">Country</span>
                        <span class="movie-detail__value">${movie.Country}</span>
                    </div>
                    <div class="movie-detail__row">
                        <span class="movie-detail__label">IMDb Rating</span>
                        <span class="movie-detail__value movie-card__rating">⭐ ${movie.imdbRating}</span>
                    </div>
                    <div class="movie-detail__row">
                        <span class="movie-detail__label">Box Office</span>
                        <span class="movie-detail__value">${movie.BoxOffice !== "N/A" ? movie.BoxOffice : "N/A"}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}
 
loadMovie();