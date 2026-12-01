import { Link, NavLink, useNavigate } from "react-router";
import { useEffect, useRef, useState } from "react";

import cartIcon from "../../assets/images/cart-icon.png";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/cartContext";

import "./Navbar.css";

// Reusable search component
function SearchBar({ value, onChange, onSearch }) {
  return (
    <form
      className="search-box"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products..."
        aria-label="Search products"
      />

      <button type="submit" aria-label="Search">
        <i className="fa-solid fa-magnifying-glass"></i>
      </button>
    </form>
  );
}

function Navbar({ onInputSearch }) {
  const navigate = useNavigate();

  const { user, logout, isAuthenticated } = useAuth();
  const { cart } = useCart();

  const [searchValue, setSearchValue] = useState("");
  const [mobileSearch, setMobileSearch] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [accountMenu, setAccountMenu] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const accountRef = useRef(null);

  const isAdmin = user?.role === "ADMIN";
  const isCustomer = isAuthenticated && !isAdmin;

  // Calculate total cart quantity
  const quantity =
    cart?.reduce((total, item) => total + Number(item?.quantity || 0), 0) || 0;

  // Search products
  function handleSearch(value) {
    setSearchValue(value);
    onInputSearch?.(value);
  }

  // Submit search
  function submitSearch() {
    onInputSearch?.(searchValue);
    setMobileSearch(false);
  }

  // Close account dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setAccountMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Logout
  async function handleLogout() {
    try {
      setIsLoggingOut(true);
      await logout();

      setAccountMenu(false);
      setMobileMenu(false);

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  }

  // User avatar
  const userAvatar = user?.thumbnail;
  const initials = user?.name?.charAt(0).toUpperCase() || "U";

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Brand */}
        <Link to="/" className="navbar-brand">
          <i className="fa-solid fa-bag-shopping"></i>
          <span>
            Shop<span className="brand-highlight">Easy</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        {!isAdmin && (
          <nav className="desktop-nav">
            <NavLink to="/" end>
              Home
            </NavLink>

            <NavLink to="/orders">My Orders</NavLink>

            {/* <NavLink to="/categories">Categories</NavLink> */}
          </nav>
        )}

        {/* Desktop Search */}
        {!isAdmin && (
          <div className="desktop-search">
            <SearchBar
              value={searchValue}
              onChange={handleSearch}
              onSearch={submitSearch}
            />
          </div>
        )}

        {/* Right Actions */}
        <div className="navbar-actions">
          {/* Mobile Search Toggle */}
          {!isAdmin && (
            <button
              type="button"
              className="icon-button mobile-search-toggle"
              onClick={() => setMobileSearch(!mobileSearch)}
              aria-label="Toggle search"
              aria-expanded={mobileSearch}
            >
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          )}

          {/* Customer Cart */}
          {isCustomer && (
            <Link
              to="/carts"
              className="navbar-cart"
              aria-label={`Shopping cart, ${quantity} items`}
            >
              <div className="cart-icon-wrapper">
                <img src={cartIcon} alt="" />

                {quantity > 0 && (
                  <span className="cart-badge">
                    {quantity > 99 ? "99+" : quantity}
                  </span>
                )}
              </div>

              <span className="action-label">Cart</span>
            </Link>
          )}

          {/* Guest Login */}
          {!isAuthenticated && (
            <div className="guest-actions">
              <Link to="/login" className="login-btn">
                Login
              </Link>

              <Link to="/signup" className="register-btn">
                Register
              </Link>
            </div>
          )}

          {/* Admin Dashboard */}
          {isAuthenticated && isAdmin && (
            <Link to="/admin" className="admin-link">
              <i className="fa-solid fa-gauge-high"></i>
              <span>Dashboard</span>
            </Link>
          )}

          {/* Customer Account Dropdown */}
          {isCustomer && (
            <div className="account-wrapper" ref={accountRef}>
              <button
                type="button"
                className={`account-button ${
                  accountMenu ? "account-active" : ""
                }`}
                onClick={() => setAccountMenu(!accountMenu)}
                aria-expanded={accountMenu}
                aria-label="Account menu"
              >
                {userAvatar && !imgError ? (
                  <img
                    key={userAvatar}
                    src={userAvatar}
                    alt=""
                    className="user-avatar"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <span className="avatar-fallback">{initials}</span>
                )}

                <span className="account-name">
                  {user?.name?.split(" ")[0] || "Account"}
                </span>

                <i className="fa-solid fa-chevron-down"></i>
              </button>

              {accountMenu && (
                <div className="account-dropdown">
                  <div className="dropdown-user">
                    <strong>{user?.name}</strong>
                    <span>{user?.email}</span>
                  </div>

                  <div className="dropdown-divider"></div>

                  <Link to="/profile" onClick={() => setAccountMenu(false)}>
                    <i className="fa-regular fa-user"></i>
                    My Profile
                  </Link>

                  <Link to="/orders" onClick={() => setAccountMenu(false)}>
                    <i className="fa-solid fa-box"></i>
                    My Orders
                  </Link>

                  <div className="dropdown-divider"></div>

                  <button
                    type="button"
                    className="dropdown-logout"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                  >
                    <i className="fa-solid fa-right-from-bracket"></i>
                    {isLoggingOut ? "Logging out..." : "Logout"}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Guest / Mobile Menu Button */}
          {!isAuthenticated && (
            <button
              type="button"
              className="icon-button mobile-menu-toggle"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle navigation"
              aria-expanded={mobileMenu}
            >
              <i
                className={`fa-solid ${mobileMenu ? "fa-xmark" : "fa-bars"}`}
              ></i>
            </button>
          )}

          {/* Customer Mobile Menu Button */}
          {isCustomer && (
            <button
              type="button"
              className="icon-button mobile-menu-toggle"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle navigation"
              aria-expanded={mobileMenu}
            >
              <i
                className={`fa-solid ${mobileMenu ? "fa-xmark" : "fa-bars"}`}
              ></i>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Search */}
      {mobileSearch && !isAdmin && (
        <div className="mobile-search-container">
          <SearchBar
            value={searchValue}
            onChange={handleSearch}
            onSearch={submitSearch}
          />
        </div>
      )}

      {/* Mobile Navigation */}
      {mobileMenu && !isAdmin && (
        <nav className="mobile-nav">
          <NavLink to="/" end onClick={() => setMobileMenu(false)}>
            <i className="fa-solid fa-house"></i>
            Home
          </NavLink>

          {/* <NavLink to="/shop" onClick={() => setMobileMenu(false)}>
            <i className="fa-solid fa-store"></i>
            My Orders
          </NavLink> */}

          {/* <NavLink to="/categories" onClick={() => setMobileMenu(false)}>
            <i className="fa-solid fa-list"></i>
            Categories
          </NavLink> */}

          {isCustomer && (
            <>
              <NavLink to="/carts" onClick={() => setMobileMenu(false)}>
                <i className="fa-solid fa-cart-shopping"></i>
                My Cart ({quantity})
              </NavLink>

              <NavLink to="/orders" onClick={() => setMobileMenu(false)}>
                <i className="fa-solid fa-box"></i>
                My Orders
              </NavLink>

              <NavLink to="/profile" onClick={() => setMobileMenu(false)}>
                <i className="fa-regular fa-user"></i>
                My Profile
              </NavLink>

              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
              >
                <i className="fa-solid fa-right-from-bracket"></i>
                {isLoggingOut ? "Logging out..." : "Logout"}
              </button>
            </>
          )}

          {!isAuthenticated && (
            <>
              <NavLink to="/login" onClick={() => setMobileMenu(false)}>
                <i className="fa-solid fa-right-to-bracket"></i>
                Login
              </NavLink>

              <NavLink to="/register" onClick={() => setMobileMenu(false)}>
                <i className="fa-solid fa-user-plus"></i>
                Register
              </NavLink>
            </>
          )}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
