import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import User from "../models/User";
import "./Login.css";

function Login({ onLogin }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isTermAccepted, setIsTermAccepted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (name.length < 2) newErrors.name = "Minimum 2 caractères";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Email invalide";
    if (password.length < 6) newErrors.password = "Minimum 6 caractères";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche le rechargement (PDF 4.3, Slide 3)
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0 && isTermAccepted) {
      const newUser = new User("1", name, email, password);
      onLogin(newUser);
      navigate("/");
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className="login-container">
      <h1 className="logo">🎬 Plateformes De Movies</h1>
      <h2>Connexion</h2>

      <form onSubmit={handleSubmit}>
        {/* Champ Nom avec icône */}
        <div className="input-group">
          <FaUser className="icon" />
          <input
            type="text"
            placeholder="Nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        {/* Champ Email avec icône */}
        <div className="input-group">
          <FaEnvelope className="icon" />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        {/* Champ Mot de passe avec toggle */}
        <div className="input-group">
          <FaLock className="icon" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className="toggle-btn"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
          {errors.password && <span className="error">{errors.password}</span>}
        </div>

        <label className="mb-4 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={isTermAccepted}
            onChange={(event) => setIsTermAccepted(event.target.checked)}
          />
          Accepter les conditions d'utilisation
        </label>

        <button type="submit" className="submit-btn" disabled={!isTermAccepted}>
          Se connecter
        </button>
      </form>
    </div>
  );
}

export default Login;