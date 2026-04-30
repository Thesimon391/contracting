import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();
  
  // 1. Estado para el Rol (mantenemos tu lógica)
  const [role, setRole] = useState('APPLICANT');

  // 2. Estado para los inputs del formulario
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    company: '' // Campo extra para reclutadores
  });

  // 3. Manejador de cambios en los inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    // 4. Creamos el objeto final usando el rol actual y los datos del form
    const newUser = {
      name: formData.name,
      email: formData.email,
      // Guardamos el rol de forma legible para el Navbar
      role: role === 'RECRUITER' ? 'Reclutador' : 'Aspirante',
      company: role === 'RECRUITER' ? formData.company : null
    };

    // 5. Guardamos en LocalStorage
    localStorage.setItem('userSession', JSON.stringify(newUser));

    alert(`¡Bienvenido ${newUser.name}! Cuenta creada como ${newUser.role}.`);
    
    // 6. Redirección
    navigate('/Home');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Crea tu cuenta</h2>
        <p>Selecciona cómo quieres usar la plataforma:</p>
        
        <div className="role-selector">
          <button 
            type="button" // Importante: para que no envíe el form
            className={role === 'APPLICANT' ? 'active' : ''} 
            onClick={() => setRole('APPLICANT')}
          >
            Soy Aspirante
          </button>
          <button 
            type="button"
            className={role === 'RECRUITER' ? 'active' : ''} 
            onClick={() => setRole('RECRUITER')}
          >
            Soy Reclutador
          </button>
        </div>

        <form className="auth-form" onSubmit={handleRegister}>
          <input 
            type="text" 
            name="name" // Coincide con el estado
            placeholder="Nombre Completo" 
            onChange={handleChange}
            required 
          />
          <input 
            type="email" 
            name="email"
            placeholder="Correo Electrónico" 
            onChange={handleChange}
            required 
          />
          <input 
            type="password" 
            name="password"
            placeholder="Contraseña" 
            onChange={handleChange}
            required 
          />
          
          {role === 'RECRUITER' && (
            <input 
              type="text" 
              name="company"
              placeholder="Nombre de la Empresa / Departamento" 
              onChange={handleChange}
              required
            />
          )}

          <button type="submit" className="submit-btn">
            Registrarse como {role === 'APPLICANT' ? 'Aspirante' : 'Reclutador'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;