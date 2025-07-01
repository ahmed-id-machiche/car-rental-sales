import React, { useEffect, useState } from 'react';
import { useNavigate, Outlet, NavLink } from 'react-router-dom';
import { useStateContext } from '../Contextt/ContexteProvide';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { adminToken, setAdminToken } = useStateContext();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (adminToken === null) return;
    if (!adminToken) {
      navigate('/admin/login', { replace: true });
    }
  }, [adminToken, navigate]);

  const handleLogout = () => {
    setAdminToken(null);
    navigate('/admin/login');
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">

        {/* Narrow Sidebar */}
        <nav
          id="sidebarMenu"
          className="col-md-2 col-lg-1 d-md-block bg-light sidebar p-2"
          style={{ minHeight: '100vh', transition: 'width 0.3s ease' }}
        >
          <div className="position-sticky pt-3 d-flex flex-column align-items-center">

            {/* Toggle Button only */}
            <button
              className="btn btn-primary mb-3"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="navLinks"
              style={{ width: '40px', height: '40px', padding: 0, fontWeight: 'bold' }}
              title={menuOpen ? 'Hide Menu' : 'Show Menu'}
            >
              {menuOpen ? '×' : '☰'}
            </button>

            {/* Collapsible menu (vertical) */}
            <div
              id="navLinks"
              className={`flex-column align-items-start ${menuOpen ? 'd-flex' : 'd-none'}`}
              style={{ width: '100%' }}
            >
              <ul className="nav flex-column w-100">
                <li className="nav-item mb-1">
                  <NavLink
                    to="/dashboard"
                    end
                    className={({ isActive }) =>
                      "nav-link px-2 py-1 fs-6 " + (isActive ? "active fw-bold" : "text-dark")
                    }
                    onClick={() => setMenuOpen(false)}
                    title="Utilisateurs"
                  >
                    Utilisateurs
                  </NavLink>
                </li>
                <li className="nav-item mb-1">
                  <NavLink
                    to="/dashboard/cars"
                    className={({ isActive }) =>
                      "nav-link px-2 py-1 fs-6 " + (isActive ? "active fw-bold" : "text-dark")
                    }
                    onClick={() => setMenuOpen(false)}
                    title="Voitures"
                  >
                    Voitures
                  </NavLink>
                </li>
                <li className="nav-item mb-1">
                  <NavLink
                    to="/dashboard/rents"
                    className={({ isActive }) =>
                      "nav-link px-2 py-1 fs-6 " + (isActive ? "active fw-bold" : "text-dark")
                    }
                    onClick={() => setMenuOpen(false)}
                    title="Locations"
                  >
                    Locations
                  </NavLink>
                </li>
                <li className="nav-item mb-1">
                  <NavLink
                    to="/dashboard/sells"
                    className={({ isActive }) =>
                      "nav-link px-2 py-1 fs-6 " + (isActive ? "active fw-bold" : "text-dark")
                    }
                    onClick={() => setMenuOpen(false)}
                    title="Ventes"
                  >
                    Ventes
                  </NavLink>
                </li>
                <li className="nav-item mb-1">
                  <NavLink
                    to="/dashboard/devis"
                    className={({ isActive }) =>
                      "nav-link px-2 py-1 fs-6 " + (isActive ? "active fw-bold" : "text-dark")
                    }
                    onClick={() => setMenuOpen(false)}
                    title="Devis"
                  >
                    Devis
                  </NavLink>
                </li>
                <li className="nav-item mb-1">
                  <NavLink
                    to="/dashboard/statistics"
                    className={({ isActive }) =>
                      "nav-link px-2 py-1 fs-6 " + (isActive ? "active fw-bold" : "text-dark")
                    }
                    onClick={() => setMenuOpen(false)}
                    title="Statistics"
                  >
                    Statistics
                  </NavLink>
                </li>
              </ul>

              <button
                onClick={handleLogout}
                className="btn btn-danger w-100 mt-3"
                style={{ fontSize: '0.8rem' }}
                title="Logout"
              >
                Déconnecter
              </button>
            </div>
          </div>
        </nav>

        {/* Main content */}
        <main className="col-md-10 col-lg-11 px-md-4 py-4 overflow-auto">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default Dashboard;
