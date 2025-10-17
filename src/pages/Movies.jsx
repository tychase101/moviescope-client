import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AgGridReact } from "ag-grid-react";
import { fetchMoviesByQuery } from "../api.jsx";
import SearchForm from "../components/SearchForm.jsx";
import "../styles/Movies.css";

export default function Movies() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [title, setTitle] = useState(searchParams.get("title") || "");
  const [year, setYear] = useState(searchParams.get("year") || "");
  const [gridReady, setGridReady] = useState(false);
  const gridRef = useRef({ api: null }); // Reference to AG Grid API

  // Handle search form submission and update URL query params
  const handleSearch = (query, selectedYear) => {
    const params = {};
    if (query) params.title = query;
    if (selectedYear) params.year = selectedYear;
    setSearchParams(params);
  };

  // Column definitions for AG Grid
  const columns = [
    {
      headerName: "Title",
      field: "title",
      width: 350,
      cellStyle: { fontWeight: "bold" },
    },
    { headerName: "Year", field: "year", width: 80 },
    { headerName: "IMDB rating", field: "imdbRating", width: 100 },
    { headerName: "RottenTomatoes", field: "rottenTomatoesRating", width: 120 },
    { headerName: "Metacritic", field: "metacriticRating", width: 100 },
    { headerName: "Rated", field: "classification", width: 100 },
  ];

  // Store grid API reference and mark grid as ready
  const onGridReady = useCallback((params) => {
    gridRef.current.api = params.api;
    setGridReady(true);
  }, []);

  // Update title/year from search params and set AG Grid data source
  useEffect(() => {
    setTitle(searchParams.get("title") || "");
    setYear(searchParams.get("year") || "");

    if (!gridReady || !gridRef.current.api) return;

    // Clear previous results before loading new ones
    gridRef.current.api.purgeInfiniteCache();

    // AG Grid datasource for infinite scrolling
    const dataSource = {
      getRows: (params) => {
        console.log(
          "Requesting rows from",
          params.startRow,
          "to",
          params.endRow
        );
        const pageNumber = Math.floor(params.startRow / 100) + 1;

        fetchMoviesByQuery(title, year, pageNumber)
          .then((data) => {
            const rowsThisPage = data.data;
            const totalRows = data.pagination.total;

            if (totalRows === 0) {
              gridRef.current.api.showNoRowsOverlay();
            } else {
              gridRef.current.api.hideOverlay();
            }

            const lastRow = totalRows <= params.endRow ? totalRows : -1;
            params.successCallback(rowsThisPage, lastRow);
          })
          .catch((error) => {
            console.error("Fetch error:", error);
            params.failCallback();
          });
      },
    };

    // Apply new datasource to grid
    gridRef.current.api.setGridOption("datasource", dataSource);
  }, [searchParams, title, year, gridReady]);

  return (
    <div className="movies-container">
      <div className="movies-wrapper">
        <SearchForm
          onSubmit={handleSearch}
          initialQuery={title}
          initialYear={year}
        />
        <div
          className="ag-theme-balham"
          style={{ width: "870px", height: "570px", overflowY: "auto" }}
        >
          <AgGridReact
            columnDefs={columns}
            rowBuffer={0}
            rowModelType="infinite"
            cacheBlockSize={100}
            cacheOverflowSize={2}
            maxConcurrentDatasourceRequests={1}
            infiniteInitialRowCount={1000}
            maxBlocksInCache={10}
            onGridReady={onGridReady}
            onRowClicked={(row) => navigate(`/movie/${row.data.imdbID}`)}
            noRowsOverlayComponent="customNoRowsOverlay"
            components={{
              customNoRowsOverlay: () => (
                <div className="movies-no-result">No results found.</div>
              ),
            }}
          />
        </div>
      </div>
    </div>
  );
}
