// ⚠️ apni real API key aur token yahan local machine pe rakho, public mat karo
const API_KEY = "348556f3508e0f131eaee33ba52bfff2";
const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzNDg1NTZmMzUwOGUwZjEzMWVhZWUzM2JhNTJiZmZmMiIsIm5iZiI6MTc2MDk0NDQ4MS4zOTgwMDAyLCJzdWIiOiI2OGY1ZTE2MTlkYWJhMGYwZDcyZDY5MGYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.cgDWRw5DTugCcJptC_t-oa2VbI9SnoP3N0-IXL7gyvQ";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const movieContainer = document.getElementById("movieContainer");

// Search Button Click
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) fetchMovies(query);
});

// Fetch Movies using Bearer Token
async function fetchMovies(query) {
  movieContainer.innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${query}`,
      {
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      }
    );
    const data = await res.json();

    if (!data.results.length) {
      movieContainer.innerHTML = "<p>No movies found 😢</p>";
      return;
    }

    movieContainer.innerHTML = "";
    data.results.forEach((movie) => {
      const poster = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "https://via.placeholder.com/300x450?text=No+Image";

      const card = document.createElement("div");
      card.classList.add("movie-card");
      card.innerHTML = `
        <img src="${poster}" alt="${movie.title}">
        <h3>${movie.title}</h3>
      `;
      card.addEventListener("click", () => showDetails(movie.id));
      movieContainer.appendChild(card);
    });
  } catch (error) {
    movieContainer.innerHTML = "<p>Something went wrong. Try again.</p>";
  }
}

// Show Movie Details
async function showDetails(movieId) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}`,
    {
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    }
  );
  const movie = await res.json();

  const overlay = document.createElement("div");
  overlay.classList.add("overlay");

  const popup = document.createElement("div");
  popup.classList.add("popup");

  popup.innerHTML = `
    <span class="close-btn">&times;</span>
    <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
    <h2>${movie.title}</h2>
    <p><strong>Release Date:</strong> ${movie.release_date}</p>
    <p><strong>Rating:</strong> ⭐ ${movie.vote_average}</p>
    <p><strong>Overview:</strong> ${movie.overview}</p>
  `;

  overlay.appendChild(popup);
  document.body.appendChild(overlay);

  popup.querySelector(".close-btn").addEventListener("click", () => overlay.remove());
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.remove();
  });
}
