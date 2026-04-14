import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition ${isActive ? "text-brand-600" : "text-slate-600 hover:text-slate-900"}`;

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 text-lg font-bold text-white">
            RR
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900">Rail Reserve</p>
            <p className="text-xs text-slate-500">Smart intercity booking</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink className={navLinkClass} to="/">
            Search
          </NavLink>
          {isAuthenticated && (
            <NavLink className={navLinkClass} to="/dashboard">
              Dashboard
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
                <p className="text-xs text-slate-500">{user?.email}</p>
              </div>
              <button
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-brand-200 hover:text-brand-600"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="rounded-xl px-4 py-2 text-sm font-medium text-slate-700" to="/login">
                Login
              </Link>
              <Link
                className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-soft transition hover:bg-brand-700"
                to="/signup"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
