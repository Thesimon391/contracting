import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  // 1. Obtenemos el usuario del LocalStorage
  const user = JSON.parse(localStorage.getItem('userSession'));

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Función para cerrar sesión
  const handleLogout = () => {
    localStorage.removeItem('userSession');
    navigate('/Login');
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
  <div className="navbar-logo">TechContract</div>
  
  <div className="navbar-links">
    <NavLink to="/Home" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
      Ofertas
    </NavLink>
    <NavLink to="/Applications" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
      Mis Postulaciones
    </NavLink>
    <NavLink to="/Contracting" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
      Contratación
    </NavLink>
  </div>

  {/* USAMOS LAS CLASES DE TU CSS: nav-actions, user-name y logout-btn */}
  <div className="nav-actions">
    {user && (
      <span className="user-name">
        Hola, <strong>{user.name}</strong>
      </span>
    )}
    <button onClick={handleLogout} className="logout-btn">
      Salir
    </button>
  </div>
</nav>
  );
};

export default Navbar;