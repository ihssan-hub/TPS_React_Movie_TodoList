import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import MoviesList from "./pages/MoviesList";
import MovieDetails from "./pages/MovieDetails";
import TodoList from "./pages/TodoList";
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [feedbackByMovie, setFeedbackByMovie] = useState({});

  const handleLogin = (user) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  const handleVote = (movieId, vote) => {
    setFeedbackByMovie((current) => ({
      ...current,
      [movieId]: { ...current[movieId], vote },
    }));
  };

  const handleAddComment = (movieId, text) => {
    setFeedbackByMovie((current) => ({
      ...current,
      [movieId]: {
        ...current[movieId],
        comments: [
          ...(current[movieId]?.comments ?? []),
          { id: `${Date.now()}-${Math.random()}`, author: currentUser.name, text },
        ],
      },
    }));
  };

  return (
    <Router>
      <div className="app-layout">
        <Navbar
          isAuthenticated={isAuthenticated}
          user={currentUser}
          onLogout={handleLogout}
        />
        <main className="main-content flex-1">
          <Routes>
            <Route
              path="/login"
              element={
                isAuthenticated
                  ? <Navigate to="/" replace />
                  : <Login onLogin={handleLogin} />
              }
            />
            <Route
              path="/"
              element={
                isAuthenticated
                  ? (
                    <MoviesList
                      feedbackByMovie={feedbackByMovie}
                      onVote={handleVote}
                      onAddComment={handleAddComment}
                    />
                  )
                  : <Navigate to="/login" replace />
              }
            />
            <Route
              path="/movie/:id"
              element={
                isAuthenticated
                  ? (
                    <MovieDetails
                      feedbackByMovie={feedbackByMovie}
                      onVote={handleVote}
                      onAddComment={handleAddComment}
                    />
                  )
                  : <Navigate to="/login" replace />
              }
            />
            <Route
              path="/profil"
              element={
                isAuthenticated
                  ? (
                    <section className="p-8 text-white">
                      <h1 className="mb-4 text-3xl font-bold">Mon profil</h1>
                      <article className="max-w-md rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-lg">
                        <div className="mb-5 flex items-center gap-4">
                          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sky-500 text-xl font-bold">
                            {currentUser.getInitials()}
                          </div>
                          <div>
                            <h2 className="text-xl font-bold">{currentUser.name}</h2>
                            <p className="text-slate-300">{currentUser.email}</p>
                          </div>
                        </div>
                        <p>
                          <strong>Membre depuis :</strong>{" "}
                          {currentUser.createdAt.toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                      </article>
                    </section>
                  )
                  : <Navigate to="/login" replace />
              }
            />
            <Route
              path="/todo"
              element={
                isAuthenticated
                  ? <TodoList />
                  : <Navigate to="/login" replace />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;