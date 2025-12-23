import React, { useState } from "react";
import { Outlet, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./MainLayout.module.css";
import PersonIcon from "@mui/icons-material/Person";
import KeyIcon from "@mui/icons-material/Key";
import LogoutIcon from "@mui/icons-material/Logout";

const MainLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={`container ${styles.nav}`}>
          <Link to="/dashboard" className={styles.logo}>
            View Mart
          </Link>

          <div className={styles.userSection}>
            <span className={styles.userName}>
              {user?.firstname} {user?.lastname}
            </span>

            <button onClick={toggleMenu} className={styles.avatar}>
              {user?.firstname?.[0]}
            </button>

            {isMenuOpen && (
              <div className={styles.dropdown}>
                <Link
                  to="/profile/edit"
                  onClick={() => setIsMenuOpen(false)}
                  className={styles.menuItem}
                >
                  <PersonIcon className={styles.icon} />
                  <span>Profile</span>
                </Link>
                <Link
                  to="/profile/change-password"
                  onClick={() => setIsMenuOpen(false)}
                  className={styles.menuItem}
                >
                  <KeyIcon className={styles.icon} />
                  <span>Password</span>
                </Link>
                <button onClick={handleLogout} className={styles.menuItem}>
                  <LogoutIcon className={styles.icon} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className={styles.footer}>
        <div className="container">
          <p>Store App 2025</p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
