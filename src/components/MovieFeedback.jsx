import { useState } from "react";
import { FaThumbsDown, FaThumbsUp } from "react-icons/fa";

function MovieFeedback({ feedback, onVote, onAddComment }) {
  const [comment, setComment] = useState("");
  const comments = feedback?.comments ?? [];

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = comment.trim();
    if (!text) return;
    onAddComment(text);
    setComment("");
  };

  return (
    <section className="movie-feedback" aria-label="Avis sur le film">
      <div className="feedback-actions">
        <button
          type="button"
          className={feedback?.vote === "like" ? "feedback-button is-active" : "feedback-button"}
          onClick={() => onVote(feedback?.vote === "like" ? null : "like")}
          aria-pressed={feedback?.vote === "like"}
        >
          <FaThumbsUp /> J'aime
        </button>
        <button
          type="button"
          className={feedback?.vote === "dislike" ? "feedback-button is-active" : "feedback-button"}
          onClick={() => onVote(feedback?.vote === "dislike" ? null : "dislike")}
          aria-pressed={feedback?.vote === "dislike"}
        >
          <FaThumbsDown /> Je n'aime pas
        </button>
      </div>
      <form className="comment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="Ajouter un commentaire..."
          aria-label="Votre commentaire"
          maxLength={300}
        />
        <button type="submit" disabled={!comment.trim()}>Publier</button>
      </form>
      {comments.length > 0 && (
        <ul className="comment-list">
          {comments.map((item) => (
            <li key={item.id}>
              <strong>{item.author}</strong>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default MovieFeedback;
