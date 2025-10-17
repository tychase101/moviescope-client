// Base URL for the backend API
const API = "http://4.237.58.241:3000";

// Fetch movies by search query and page (used for AG Grid infinite scrolling)
export function fetchMoviesByQuery(title, year, page) {
  const encodedTitle = encodeURIComponent(title);
  const encodedYear = encodeURIComponent(year);

  // Construct URL with query parameters
  const url = `${API}/movies/search?title=${encodedTitle}&page=${page}${
    encodedYear ? `&year=${encodedYear}` : ""
  }`;

  return fetch(url)
    .then((res) => {
      if (!res.ok) {
        // If response is not OK, throw an error with the status
        throw new Error(`HTTP error ${res.status}: ${res.statusText}`);
      }
      return res.json(); // Parse and return the JSON response
    })
    .then((data) => {
      // Format the movie data for use in AG Grid
      return {
        data: data.data.map((movie) => ({
          title: movie.title,
          year: movie.year,
          imdbID: movie.imdbID,
          imdbRating: movie.imdbRating,
          rottenTomatoesRating: movie.rottenTomatoesRating,
          metacriticRating: movie.metacriticRating,
          classification: movie.classification,
        })),
        pagination: data.pagination,
      };
    })
    .catch((error) => {
      // Log and rethrow any fetch or processing errors
      console.error("Error fetching movies:", error);
      throw error;
    });
}

// Fetch a single movie by its IMDb ID
export function fetchMovieById(movieId) {
  const url = `${API}/movies/data/${encodeURIComponent(movieId)}`;
  return fetch(url)
    .then((res) => {
      if (!res.ok) {
        // Throw error if response is not OK
        throw new Error(`HTTP error ${res.status}: ${res.statusText}`);
      }
      return res.json(); // Parse and return the JSON movie object
    })
    .then((data) => {
      return data;
    })
    .catch((error) => {
      // Log and rethrow error
      console.error("Error fetching movie:", error);
      throw error;
    });
}

// Fetch person details by ID with authorisation
export function fetchPersonById(personId, token) {
  const url = `${API}/people/${encodeURIComponent(personId)}`;

  return fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`, // Include JWT token for authentication
    },
  })
    .then((res) => {
      if (!res.ok) {
        // Throw error if response is not OK
        const error = new Error(`HTTP error ${res.status}: ${res.statusText}`);
        error.status = res.status;
        throw error;
      }
      return res.json(); // Parse and return the JSON person object
    })
    .then((data) => {
      return data;
    })
    .catch((error) => {
      // Log and rethrow error
      console.error("Error fetching person:", error);
      throw error;
    });
}
