import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // LÓGICA DE SIMULACIÓN:
    // Si el correo tiene la palabra "admin", entra como Reclutador
    // Si no, entra como Aspirante
    if (email.includes('admin')) {
      alert('Bienvenido, Reclutador');
      navigate('/Contracting'); // Ruta para crear contrataciones
    } else {
      alert('Bienvenido, Aspirante');
      navigate('/Home'); // Ruta para ver ofertas y aplicar
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Iniciar Sesión</h2>
        <p className="login-subtitle">Ingresa tus credenciales para acceder</p>
        
        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label>Correo Electrónico</label>
            <input 
              type="email" 
              placeholder="ejemplo@correo.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <div className="input-group">
            <label>Contraseña</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <button type="submit" className="login-btn">Entrar</button>
        </form>

        <div className="login-footer">
          <p>¿No tienes cuenta? <span onClick={() => navigate('/Register')}>Regístrate aquí</span></p>
        </div>
      </div>
    </div>
  );
};

export default Login;