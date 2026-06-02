const API_KEY = "ad836ebc";
const BASE_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

const searchBar = document.getElementById("search-bar");
const searchInput = document.getElementById("search-input");
const movieList = document.getElementById("movie-list");
const resultsStatus = document.getElementById("results-status");
const sortBar = document.getElementById("sort-bar");
const sortSelect = document.getElementById("sort-select");

let currentMovies = [];

searchBar.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query)
        searchMovies(query);
});

async function searchMovies(query) {
    setStatus("Searching...");
    movieList.innerHTML = "";
    sortBar.classList.add("hidden");
    sortSelect.value = "default";

    const movies = await fetch(`${BASE_URL}&s=${encodeURIComponent(query)}&type=movie`);
    const movieData = await movies.json();
    if (movieData.Response === "True") {
        currentMovies = movieData.Search;
        setStatus(`${movieData.totalResults} results for "${query}"`);
        sortBar.classList.remove("hidden");
        renderMovies(currentMovies);
    } else {
        currentMovies = [];
        setStatus(`No results found for "${query}".`);
    }
}

function sortMovies(movies, filter) {
    switch (filter) {
        case "az":
            return movies.sort((a, b) => a.Title.localeCompare(b.Title));
        case "za":
            return movies.sort((a, b) => b.Title.localeCompare(a.Title));
        case "newest":
            return movies.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
        case "oldest":
            return movies.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
        default:
            return movies;
    }
}

function renderMovies(movies) {
    movieList.innerHTML = movies.map((movie) => movieToHTML(movie)).join("");
}

function movieToHTML(movie) {
    const poster = movie.Poster !== "N/A" ? `<img class="movie-card__poster" src="${movie.Poster}" alt="${movie.Title} poster" loading="lazy">` : `<div class="movie-card__poster--fallback">No Image</div>`;
    return `
    <div class="movie-card" onclick="goToMovie('${movie.imdbID}')">
        ${poster}
        <div class="movie-card__info">
            <p class="movie-card__title">${movie.Title}</p>
            <div class="movie-card__meta">
                <span class="movie-card__year">${movie.Year}</span>
            </div>
        </div>
    </div>
    `;
}

function goToMovie(imdbID) {
    localStorage.setItem("imdbID", imdbID);
    window.location.href = `${window.location.origin}/movie.html`;
}

function setStatus(message) {
    resultsStatus.textContent = message;
    resultsStatus.classList.remove("hidden");
}

function onSortChange() {
    const sorted = sortMovies([...currentMovies], sortSelect.value);
    renderMovies(sorted);
}

// Load default movies on page load
searchMovies("movie");