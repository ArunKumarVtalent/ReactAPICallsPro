import { Outlet, NavLink, Navigate } from 'react-router-dom';

export function Base() {
  const logged = sessionStorage.getItem('IsAuthenticated');
  const role = sessionStorage.getItem('UserRole');

  if (logged === 'True' && role) {
    return <Navigate to={'/dashboard'} replace />;
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/login', label: 'Login' },
    { to: '/register', label: 'Register' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const displayedLinks = navLinks.filter(
    (l) => !(l.to === '/login' || l.to === '/register') || logged !== 'True'
  );

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <header className="shadow-sm bg-white">
        <div className="container py-3 d-flex flex-column flex-md-row justify-content-between align-items-center">
          <NavLink to="/" className="d-flex align-items-center text-decoration-none text-dark fw-bold fs-4">
            <span className="me-2">🚗</span>
            <span>DriveHub</span>
          </NavLink>
          <nav className="nav gap-2 mt-3 mt-md-0">
            {displayedLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-link px-3 py-2 rounded-pill ${isActive ? 'bg-dark text-white' : 'text-secondary'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="bg-dark text-white py-4 mt-4">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <div>
            <h5 className="mb-1">DriveHub</h5>
            <p className="mb-0 small text-white-50">Premium experiences for modern travelers.</p>
          </div>
          <div className="small text-white-50">
            © 2026 DriveHub • <a href="/contact" className="text-white-50 text-decoration-none">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Base;