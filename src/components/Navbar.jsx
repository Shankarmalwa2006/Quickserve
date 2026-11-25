import { NavLink, Link } from "react-router-dom";
import {
  Wrench,
  Sun,
  Moon,
  BriefcaseBusiness,
  Menu,
  X,
} from "lucide-react";

function Navbar({
  theme,
  toggleTheme,
  mobileMenuOpen,
  setMobileMenuOpen,
  openAuth,
  user,
  handleLogout,
}) {
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar">
      <NavLink
        to="/"
        className="brand"
        aria-label="QuickServe home"
        onClick={closeMobileMenu}
      >
        <span className="brand-icon">
          <Wrench size={23} strokeWidth={2.5} />
        </span>

        <span className="brand-name">
          Quick<span>Serve</span>
        </span>
      </NavLink>

      <nav className={`nav-links ${mobileMenuOpen ? "nav-open" : ""}`}>
        <NavLink to="/" onClick={closeMobileMenu}>
          Home
        </NavLink>

        <NavLink to="/services" onClick={closeMobileMenu}>
          Explore
        </NavLink>

        <Link to="/#how-it-works" onClick={closeMobileMenu}>
          How It Works
        </Link>

        <Link to="/#about" onClick={closeMobileMenu}>
          About
        </Link>
      </nav>

      <div className="nav-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${
            theme === "light" ? "dark" : "light"
          } mode`}
          title={`Switch to ${
            theme === "light" ? "dark" : "light"
          } mode`}
        >
          {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          <span>{theme === "light" ? "Dark" : "Light"}</span>
        </button>

        {(!user || user.role === "customer") && (
          <Link
            to="/services"
            className="button button-primary nav-book"
            onClick={closeMobileMenu}
          >
            Book a Service
          </Link>
        )}

        <div className="auth-nav-actions">
          {user ? (
            <>
              <Link
                to="/profile"
                className="auth-nav-login"
                onClick={closeMobileMenu}
                title="View My Profile"
              >
                Hi, {user.full_name?.split(" ")[0]}
              </Link>

              {user.role === "provider" ? (
                <>
                  <Link
                    to="/provider/dashboard"
                    className="my-bookings-link"
                    onClick={closeMobileMenu}
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/profile"
                    className="my-bookings-link"
                    onClick={closeMobileMenu}
                  >
                    My Profile
                  </Link>
                </>
              ) : user.role === "admin" ? (
                <Link
                  to="/admin/dashboard"
                  className="my-bookings-link"
                  onClick={closeMobileMenu}
                >
                  Admin Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/my-bookings"
                    className="my-bookings-link"
                    onClick={closeMobileMenu}
                  >
                    My Bookings
                  </Link>
                  <Link
                    to="/profile"
                    className="my-bookings-link"
                    onClick={closeMobileMenu}
                  >
                    My Profile
                  </Link>
                </>
              )}

              <button
                type="button"
                className="auth-nav-signup"
                onClick={() => {
                  closeMobileMenu();
                  handleLogout();
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="auth-nav-login"
                onClick={() => openAuth("login", "customer")}
              >
                Login
              </button>

              <button
                type="button"
                className="auth-nav-signup"
                onClick={() => openAuth("signup", "customer")}
              >
                Sign Up
              </button>

              <button
                type="button"
                className="auth-provider-link"
                onClick={() => openAuth("signup", "provider")}
              >
                <BriefcaseBusiness size={16} />
                <span>Become a Provider</span>
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;