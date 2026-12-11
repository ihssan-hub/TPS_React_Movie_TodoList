import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import MovieCard from "../components/MovieCard";
import { disneyMovies } from "../data/disneyMovies";
import "./MoviesList.css";

function MoviesList({ feedbackByMovie, onVote, onAddComment }) {
  const [search, setSearch] = useState("");
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featuredMovie = disneyMovies[featuredIndex];
  const filteredMovies = disneyMovies.filter((movie) =>
    movie.title.toLocaleLowerCase("fr").includes(search.trim().toLocaleLowerCase("fr"))
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setFeaturedIndex((index) => (index + 1) % disneyMovies.length);
    }, 3500);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="movies-page">
      <h1>Films Disney</h1>
      <h2></h2>
      <div className="single-movie">
        <button
          type="button"
          className="carousel-arrow"
          onClick={() => setFeaturedIndex((index) => (index - 1 + disneyMovies.length) % disneyMovies.length)}
          aria-label="Film précédent"
        >
          ‹
        </button>
        <MovieCard
          movie={featuredMovie}
          feedback={feedbackByMovie[featuredMovie.id]}
          onVote={(vote) => onVote(featuredMovie.id, vote)}
          onAddComment={(text) => onAddComment(featuredMovie.id, text)}
        />
        <button
          type="button"
          className="carousel-arrow"
          onClick={() => setFeaturedIndex((index) => (index + 1) % disneyMovies.length)}
          aria-label="Film suivant"
        >
          ›
        </button>
      </div>
      <h2> Liste des films</h2>
      <label className="movie-search">
        <FaSearch aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher un film..."
          aria-label="Rechercher un film"
        />
      </label>
      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            feedback={feedbackByMovie[movie.id]}
            onVote={(vote) => onVote(movie.id, vote)}
            onAddComment={(text) => onAddComment(movie.id, text)}
          />
        ))}
        {filteredMovies.length === 0 && <p>Aucun film ne correspond à votre recherche.</p>}
      </div>
    </div>
  );
}

export default MoviesList;