const movieData = {
    trending: [
        {
            name: "Inception",
            image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
        },
        {
            name: "Interstellar",
            image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
        },
        {
            name: "The Dark Knight",
            image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
        },
        {
            name: "Avatar",
            image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"
        }
    ],

    popular: [
        {
            name: "Joker",
            image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
        },
        {
            name: "Avengers",
            image: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg"
        },
        {
            name: "Spider-Man",
            image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg"
        }
    ],

    top: [
        {
            name: "Dune",
            image: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg"
        },
        {
            name: "John Wick",
            image: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg"
        }
    ]
};

// Display movies
function displayMovies(movies, containerId) {
    const container = document.getElementById(containerId);

    container.innerHTML = "";

    movies.forEach(movie => {
        const card = document.createElement("div");

        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.image}" alt="${movie.name}">
        `;

        card.addEventListener("click", () => {
            alert("You selected: " + movie.name);
        });

        container.appendChild(card);
    });
}

// Load all movie sections
displayMovies(movieData.trending, "trendingMovies");
displayMovies(movieData.popular, "popularMovies");
displayMovies(movieData.top, "topMovies");

// Play button
function playMovie() {
    alert("Movie playback feature coming soon!");
}

// More Info
function showInfo() {
    document.getElementById("movieModal").style.display = "flex";
}

// Close popup
function closeModal() {
    document.getElementById("movieModal").style.display = "none";
}

// Search movies
document.getElementById("search").addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();

    const allMovies = [
        ...movieData.trending,
        ...movieData.popular,
        ...movieData.top
    ];

    const filteredMovies = allMovies.filter(movie =>
        movie.name.toLowerCase().includes(searchValue)
    );

    displayMovies(filteredMovies, "trendingMovies");
});