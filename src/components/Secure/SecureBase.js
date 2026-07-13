import { Navigate, Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import secureImage from '../../assets/Images/Img.jpg';

export function SecureBase() {
  const navigate = useNavigate();
  const location = useLocation();
  const logged = sessionStorage.getItem('IsAuthenticated');
  const role = sessionStorage.getItem('UserRole');

  if (!logged || logged !== 'True') {
    return <Navigate to="/login" replace />;
  }

  if (!role) {
    sessionStorage.removeItem('IsAuthenticated');
    return <Navigate to="/login" replace />;
  }

  const currentPath = location.pathname.toLowerCase();
  if (currentPath === '/dashboard') {
    return <Navigate to="/dashboard" replace />;
  }

  const links = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/profile', label: 'Profile' },
    { to: '/details', label: 'Details' },
  ];

  const handleLogout = () => {
    sessionStorage.removeItem('IsAuthenticated');
    navigate('/login');
  };

  return (
    <div className="min-vh-100 bg-light">
      <div className="container-fluid">
        <div className="row min-vh-100">
          <aside className="col-lg-3 bg-dark text-white p-4 p-lg-5 d-flex flex-column">
            <div>
              <h3 className="fw-bold mb-1">Secure Zone</h3>
              <p className="text-white-50 mb-4">Private dashboard for your account</p>
            </div>

            <img src={secureImage} alt="Secure dashboard" className="img-fluid rounded-4 shadow-sm mb-4" />

            <nav className="nav flex-column gap-2">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `nav-link rounded-pill px-3 py-2 ${isActive ? 'bg-info text-dark' : 'text-white-50'}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <button type="button" className="btn btn-outline-light mt-3 w-100" onClick={handleLogout}>
              Logout
            </button>

            <div className="mt-auto rounded-4 bg-white bg-opacity-10 p-3 mt-4">
              <h6 className="fw-semibold">Need help?</h6>
              <p className="small mb-0 text-white-50">Our team is available to guide you through every step.</p>
            </div>
          </aside>

          <main className="col-lg-9 p-4 p-lg-5">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
              <div>
                <h2 className="fw-bold mb-1">Welcome back</h2>
                <p className="text-muted mb-0">Manage your account, personal profile, and activity details.</p>
              </div>
              <button className="btn btn-dark mt-3 mt-md-0">Quick Actions</button>
            </div>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default SecureBase;