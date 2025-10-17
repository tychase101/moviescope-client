import { createRoot } from "react-dom/client";
import { AuthProvider } from "./AuthContext";
import App from "./App.jsx";
import "./styles/index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-balham.css";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <App />
  </AuthProvider>
);
