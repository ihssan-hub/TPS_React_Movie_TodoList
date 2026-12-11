import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import MovieFeedback from "./MovieFeedback";
import "./MovieFeedback.css";
import "./MovieCard.css";

function MovieCard({ movie, feedback, onVote, onAddComment }) {
  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.id}`} className="movie-card-link">
        <img src={movie.poster} alt={movie.title} className="movie-poster" />
        <div className="movie-info">
          <h3>{movie.title}</h3>
          <p className="movie-year">📅 {movie.year}</p>
          <div className="movie-rating">
            <FaStar /> {movie.rating}
          </div>
        </div>
      </Link>
      <MovieFeedback
        feedback={feedback}
        onVote={onVote}
        onAddComment={onAddComment}
      />
    </article>
  );
}

export default MovieCard;