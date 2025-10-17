import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchMovieById } from "../api.jsx";
import { Badge } from "reactstrap";
import { genreColours } from "../data/genreColours.jsx";
import { countryCodes } from "../data/countryCodes";
import { AgGridReact } from "ag-grid-react";
import "../styles/Movie.css";

export default function Movie() {
  const navigate = useNavigate();
  const { imdbID } = useParams(); // Get movie ID from route
  const [movie, setMovie] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch movie data when component mounts
  useEffect(() => {
    fetchMovieById(imdbID)
      .then((movie) => {
        setMovie(movie);
      })
      .catch((error) => {
        setMessage(error.message);
      });
  }, []);

  // Column definitions for AG Grid (principals table)
  const columns = [
    {
      headerName: "Role",
      field: "category",
      width: 270,
      cellStyle: { fontWeight: "bold" },
      valueFormatter: (params) => {
        const value = params.value || "";
        return value.charAt(0).toUpperCase() + value.slice(1);
      },
    },
    { headerName: "Name", field: "name", width: 300 },
    {
      headerName: "Character",
      field: "characters",
      width: 300,
      valueFormatter: (params) => {
        const value = params.value;
        return Array.isArray(value) ? value.join(", ") : "N/A";
      },
    },
  ];

  return (
    <div>
      {message && <p style={{ color: "red" }}>{message}</p>}

      {movie && (
        <div className="movie-container">
          <h1 className="movie-title">{movie.title}</h1>
          <div className="movie-wrapper">
            <div className="movie-details">
              <p className="movie-plot">{movie.plot}</p>
              <p>
                <span>Released in </span>
                <span className="movie-detail-value">{movie.year}</span>
              </p>
              <p>
                <span>Runtime: </span>
                <span className="movie-detail-value">
                  {movie.runtime} minutes
                </span>
              </p>
              <p>
                Genres:
                {(Array.isArray(movie.genres)
                  ? movie.genres
                  : movie.genres
                  ? movie.genres.split(",")
                  : []
                ).map((genre) => {
                  const trimmedGenre = genre.trim();
                  const lowerGenre = trimmedGenre.toLowerCase();
                  const color = genreColours[lowerGenre] || "secondary";
                  return (
                    <Badge
                      color={color}
                      key={trimmedGenre}
                      className="genre-badges"
                    >
                      {trimmedGenre}
                    </Badge>
                  );
                })}
              </p>
              <p>
                <span>Country: </span>
                <span className="movie-detail-value">{movie.country}</span>

                {countryCodes[movie.country] && (
                  <img
                    src={`https://flagcdn.com/w40/${countryCodes[
                      movie.country
                    ].toLowerCase()}.png`}
                    alt={`${movie.country} flag`}
                    className="flag-icon"
                  />
                )}
              </p>
              <p>
                <span>Box Office: </span>
                <span className="movie-detail-value">
                  ${movie.boxoffice?.toLocaleString() ?? "N/A"}
                </span>
              </p>
              <p>
                <span>Internet Movie Database: </span>
                <span className="movie-detail-value">
                  {movie.ratings?.find(
                    (r) => r.source === "Internet Movie Database"
                  )?.value ?? "N/A"}
                  /10
                </span>
              </p>
              <p>
                <span>Rotten Tomatoes: </span>
                <span className="movie-detail-value">
                  {movie.ratings?.find((r) => r.source === "Rotten Tomatoes")
                    ?.value ?? "N/A"}
                  %
                </span>
              </p>
              <p>
                <span>Metacritic: </span>
                <span className="movie-detail-value">
                  {movie.ratings?.find((r) => r.source === "Metacritic")
                    ?.value ?? "N/A"}
                  %
                </span>
              </p>
            </div>

            <img
              src={movie.poster}
              alt="Movie Poster"
              className="movie-poster"
            />
          </div>

          <div
            className="ag-theme-balham"
            style={{
              width: "872px",
            }}
          >
            <AgGridReact
              columnDefs={columns}
              rowData={movie.principals}
              pagination={true}
              paginationPageSize={10}
              paginationPageSizeSelector={[10, 20, 50, 100]}
              onRowClicked={(row) => navigate(`/person/${row.data.id}`)}
              domLayout="autoHeight"
            />
          </div>
        </div>
      )}
    </div>
  );
}
