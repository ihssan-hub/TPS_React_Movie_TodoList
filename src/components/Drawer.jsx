import { Link, useNavigate } from "react-router-dom";
import { FaSignInAlt, FaSignOutAlt } from "react-icons/fa";

function Drawer({ isAuthenticated, user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <aside className="flex min-h-screen w-72 flex-col bg-slate-900 p-5 text-white shadow-xl">
      {isAuthenticated && user ? (
        <div>
          <div className="mb-6 flex items-center gap-4 border-b border-slate-700 pb-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-500 text-xl font-bold">
              {user.getInitials()}
            </div>
            <div className="min-w-0">
              <h2 className="truncate font-bold">{user.name}</h2>
              <p className="truncate text-sm text-slate-300">{user.email}</p>
            </div>
          </div>
          <Link to="/" className="mb-2 block rounded-lg px-4 py-3 hover:bg-slate-800">
            Films Disney
          </Link>
          <Link to="/profil" className="mb-2 block rounded-lg px-4 py-3 hover:bg-slate-800">
            Mon profil
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-4 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-red-300 hover:bg-slate-800"
          >
            <FaSignOutAlt /> Déconnexion
          </button>
        </div>
      ) : (
        <div>
          <h2 className="mb-6 text-2xl font-bold">Menu</h2>
          <Link
            to="/login"
            className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-800"
          >
            <FaSignInAlt /> Login
          </Link>
        </div>
      )}
    </aside>
  );
}

export default Drawer;
