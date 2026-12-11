import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FaPlay, FaArrowLeft, FaStar } from "react-icons/fa";
import { disneyMovies } from "../data/disneyMovies";
import MovieFeedback from "../components/MovieFeedback";
import "../components/MovieFeedback.css";
import "./MovieDetails.css";

function MovieDetails({ feedbackByMovie, onVote, onAddComment }) {
  const { id } = useParams();
  const movie = disneyMovies.find((item) => item.id === id) || disneyMovies[0];

  useEffect(() => {
    document.title = `${movie.title} | Disney`;
    return () => {
      document.title = "TP2 React";
    };
  }, [movie.title]);

  return (
    <div className="details-page">
      <Link to="/" className="back-btn">
        <FaArrowLeft /> Retour
      </Link>

      <div className="movie-header">
        <img src={movie.poster} alt={movie.title} className="movie-poster" />
        <div className="movie-content">
          <h1>{movie.title} <span className="year">({movie.year})</span></h1>
          <div className="rating">
            <FaStar /> {movie.rating}/10
          </div>
          <p className="overview">{movie.overview}</p>
          <button className="play-btn">
            <FaPlay /> Lire le film
          </button>
        </div>
      </div>

      <section className="details-feedback">
        <h2>Votre avis</h2>
        <MovieFeedback
          feedback={feedbackByMovie[movie.id]}
          onVote={(vote) => onVote(movie.id, vote)}
          onAddComment={(text) => onAddComment(movie.id, text)}
        />
      </section>

      {/* Lecteur vidéo YouTube */}
      <div className="video-player">
        <iframe
          width="100%"
          height="500"
          src={movie.trailer}
          title="Movie Trailer"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default MovieDetails;