import "../styles/Home.css";
import heroImg from "../assets/movie-posters.jpg";

// Home page with title, image, and welcome message
export default function Home() {
  return (
    <div className="home-container">
      <div className="home-background-div"></div>
      <div className="home-foreground-div">
        <div className="home-text">
          <h1 className="home-title">🎬 MovieScope</h1>
          <p className="home-subtitle">
            Welcome to the ultimate movie search and analysis tool – built by
            Tyler Santos.
          </p>
        </div>
        <img className="home-image" src={heroImg} alt="Movie posters" />
      </div>
    </div>
  );
}
