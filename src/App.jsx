import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/App.css";

// Shared layout components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Page components
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import Movie from "./pages/Movie";
import Person from "./pages/Person";
import Register from "./pages/Register";
import Loginout from "./pages/Loginout";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/movie/:imdbID" element={<Movie />} />
            <Route path="/person/:id" element={<Person />} />
            <Route path="/register" element={<Register />} />
            <Route path="/loginout" element={<Loginout />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
