import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { fetchPersonById } from "../api";
import { AgGridReact } from "ag-grid-react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
import { getRatingCounts } from "../utils/chart";
import "../styles/Person.css";

// Register chart.js modules for bar chart rendering
ChartJS.register(CategoryScale, LinearScale, BarElement, Title);

function Person() {
  const navigate = useNavigate();
  const { message, setMessage, token, refreshAuthToken } = useAuth();
  const { id } = useParams(); // Person ID from route
  const [person, setPerson] = useState(null); // Holds person data

  // Fetch person data when component loads or token/ID changes
  useEffect(() => {
    setMessage(""); // Clear existing auth messages

    if (!token) {
      setMessage("You must log in to view this page.");
      return;
    }

    fetchPersonById(id, token)
      .then((data) => {
        setPerson(data);
      })
      .catch((error) => {
        if (error.status === 401) {
          // If token expired, try to refresh it
          refreshAuthToken();
        } else {
          setMessage(error.message);
        }
      });
  }, [setMessage, token, id]);

  // AG Grid column definitions for person's roles
  const columns = [
    {
      headerName: "Role",
      field: "category",
      width: 150,
      cellStyle: { fontWeight: "bold" },
      valueFormatter: (params) => {
        const value = params.value || "";
        return value.charAt(0).toUpperCase() + value.slice(1);
      },
    },
    {
      headerName: "Movie",
      field: "movieName",
      width: 300,
      cellStyle: {
        color: "blue",
        textDecoration: "underline",
        cursor: "pointer",
      },
    },
    {
      headerName: "Characters",
      field: "characters",
      width: 150,
      valueFormatter: (params) => {
        const value = params.value;
        return Array.isArray(value) ? value.join(", ") : value || "N/A";
      },
    },
    { headerName: "Rating", field: "imdbRating", width: 95 },
  ];

  // Chart.js bar chart data configuration
  const chartData = {
    labels: ["0-1", "2-3", "4-5", "6-7", "8-9", "10"],
    datasets: [
      {
        label: "Number of Films",
        data: getRatingCounts(person ? person.roles : []),
        backgroundColor: "steelblue",
      },
    ],
  };

  // Chart display options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { beginAtZero: true, ticks: { precision: 0 } },
    },
  };

  return (
    <div className="content-container1">
      {/* Display error message if needed */}
      {message && <p style={{ color: "red" }}>{message}</p>}

      {/* Show person data if loaded */}
      {person && (
        <div className="content-container2">
          <h1>{person.name}</h1>
          <p>
            {person.birthYear ? `${person.birthYear} — ` : ""}
            {person.deathYear ? `${person.deathYear}` : ""}
          </p>

          {/* AG Grid: list of roles */}
          <div
            className="ag-theme-balham"
            style={{
              width: "700px",
            }}
          >
            <AgGridReact
              columnDefs={columns}
              rowData={person.roles}
              pagination={true}
              paginationPageSize={10}
              paginationPageSizeSelector={[10, 20, 50, 100]}
              onRowClicked={(row) => navigate(`/movie/${row.data.movieId}`)}
              domLayout="autoHeight"
            />
          </div>

          {/* Chart showing role rating distribution */}
          <p className="chart-title">IMDB ratings at a glance</p>
          <div className="chart-container">
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Person;
