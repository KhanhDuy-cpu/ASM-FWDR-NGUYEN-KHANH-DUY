import React from 'react';

function Header() {
  return (
    <header className="site-header">
      <div className="header-container">
        <a href="#top" className="brand-logo" aria-label="FPT Aptech Home">
          <svg
            className="brand-icon"
            viewBox="0 0 36 36"
            width="28"
            height="28"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="fptFlame" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#facc15" />
                <stop offset="55%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#dc2626" />
              </linearGradient>
            </defs>
            <circle cx="18" cy="18" r="16" fill="#fff7ed" stroke="#f97316" strokeWidth="1.5" />
            <path
              d="M18 6 C22 12 26 16 26 21 C26 25.5 22.4 29 18 29 C13.6 29 10 25.5 10 21 C10 17.5 12.5 14 15 11.5 C15 14.5 16.8 16 18 16 C18 12.5 18 9 18 6 Z"
              fill="url(#fptFlame)"
            />
          </svg>
          <span className="brand-name">FPT Aptech</span>
        </a>

        <nav className="main-nav" aria-label="Primary Navigation">
          <a href="#about" className="nav-link">About Us</a>
          <a href="#products" className="nav-link">Products</a>
          <a href="#booking" className="nav-link">Booking</a>
          <a href="#locations" className="nav-link">Locations</a>
        </nav>

        <div className="auth-actions">
          <button type="button" className="btn btn-signin">
            Sign in
          </button>
          <button type="button" className="btn btn-signup">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
