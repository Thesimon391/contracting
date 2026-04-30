import React, { useState, useEffect } from 'react'; // Añadimos useEffect
import { useNavigate } from 'react-router-dom';     // Añadimos useNavigate
import { useLocalStorage } from '../../hooks/useLocalStorage';
import './Contracting.css';

const Contracting = () => {
  const navigate = useNavigate();
  const [applicants, setApplicants] = useLocalStorage('LISTA_POSTULADOS', []);
  const [user] = useLocalStorage('userSession', null);

  useEffect(() => {
    // 1. Verificamos si terminó de cargar el user
    if (user === null) return; 

    // 2. Validación estricta
    // IMPORTANTE: Mira si en tu LocalStorage el rol dice "Reclutador" o "RECRUITER"
    if (user.role !== 'Reclutador') {
      alert("Acceso denegado.");
      navigate('/Home');
    }
  }, [user, navigate]);


  const [vacancyData, setVacancyData] = useState({
    title: '', department: '', location: '', salary: '', 
    contractType: 'TERMINO_INDEFINIDO', description: ''
  });

  const handleVacancyChange = (e) => {
    setVacancyData({ ...vacancyData, [e.target.name]: e.target.value });
  };

  const publishJob = (e) => {
    e.preventDefault();
    const newJob = { ...vacancyData, id: Date.now() };
    setVacancies([...vacancies, newJob]);
    alert(`Vacante "${vacancyData.title}" guardada con éxito.`);
    setVacancyData({
      title: '', department: '', location: '', salary: '', 
      contractType: 'TERMINO_INDEFINIDO', description: ''
    });
  };

  const hirePerson = (id, name) => {
    alert(`¡Felicidades! Has contratado a ${name}.`);
    const updatedApplicants = applicants.filter(app => app.id !== id);
    setApplicants(updatedApplicants);
  };

  // 3. Renderizado Condicional (Por si el useEffect tarda un milisegundo)
  if (!user || user.role !== 'Reclutador') {
    return null; 
  }
  // Función para Aceptar
  const acceptApplicant = (id, name) => {
    const updated = applicants.map(app => {
      if (app.id === id) {
        return { ...app, status: 'ACEPTADO', message: '¡Felicidades! Has sido seleccionado.' };
      }
      return app;
    });
    setApplicants(updated);
    alert(`Has aceptado a ${name}.`);
  };

  // Función para Rechazar
  const rejectApplicant = (id, name) => {
    const updated = applicants.map(app => {
      if (app.id === id) {
        return { ...app, status: 'RECHAZADO', message: 'Gracias por participar, hemos continuado con otro perfil.' };
      }
      return app;
    });
    setApplicants(updated);
    alert(`Has rechazado a ${name}.`);
  };

  return (
    <div className="contracting-container">
      {/* ... TODO TU JSX ACTUAL ... */}
      <section className="contracting-section">
        <div className="contracting-card">
          <header className="contracting-header">
            <h2>Crear Nueva Vacante</h2>
            <p>Define las especificaciones para atraer al mejor talento.</p>
          </header>
          <form onSubmit={publishJob} className="contracting-form">
            <div className="contracting-grid">
              <div className="input-group">
                <label>Nombre del Cargo</label>
                <input type="text" name="title" placeholder="Ej: Senior Java Dev" onChange={handleVacancyChange} required />
              </div>
              <div className="input-group">
                <label>Ubicación</label>
                <input type="text" name="location" placeholder="Ej: Medellín (Híbrido)" onChange={handleVacancyChange} required />
              </div>
              <div className="input-group">
                <label>Departamento</label>
                <select name="department" value={vacancyData.department} onChange={handleVacancyChange} required>
                  <option value="">Seleccione...</option>
                  <option value="Tecnología">Tecnología</option>
                  <option value="Diseño">Diseño</option>
                  <option value="Talento Humano">Talento Humano</option>
                </select>
              </div>
              <div className="input-group">
                <label>Salario</label>
                <input type="number" name="salary" placeholder="Monto mensual" onChange={handleVacancyChange} required />
              </div>
              <div className="input-group">
                <label>Tipo de Contrato</label>
                <select name="contractType" onChange={handleVacancyChange}>
                  <option value="TERMINO_INDEFINIDO">Término Indefinido</option>
                  <option value="TERMINO_FIJO">Término Fijo</option>
                  <option value="PRESTACION_SERVICIOS">Prestación de Servicios</option>
                </select>
              </div>
              <div className="input-group full-width">
                <label>Descripción del Puesto</label>
                <textarea name="description" rows="3" placeholder="Describe las responsabilidades..." onChange={handleVacancyChange} required></textarea>
              </div>
            </div>
            <button type="submit" className="confirm-btn">Publicar Oferta</button>
          </form>
        </div>
      </section>

      {/* SECCIÓN 2: VER POSTULADOS */}
      <section className="contracting-section">
        <div className="contracting-card">
          <header className="contracting-header">
            <h2>Candidatos Postulados</h2>
            <p>Revisa los perfiles y formaliza la contratación.</p>
          </header>
          
          <div className="applicants-list">
            {/* En el map de applicants dentro de Contracting.jsx */}
              {applicants.map(app => (
                <div key={app.id} className="applicant-item">
                  <div className="applicant-info">
                    {/* Mostramos los datos que vienen desde JobCard */}
                    <p className="app-name">{app.applicantName}</p> 
                    <p className="app-role">Postulado a: {app.position}</p>
                    <span className={`status-badge ${app.status.toLowerCase()}`}>{app.status}</span>
                  </div>
                  
                  {/* Solo mostramos los botones si la postulación está pendiente */}
                  {app.status === 'PENDIENTE' && (
                    <div className="applicant-actions">
                      <button className="accept-btn" onClick={() => acceptApplicant(app.id, app.applicantName)}>Aceptar</button>
                      <button className="reject-btn" onClick={() => rejectApplicant(app.id, app.applicantName)}>Rechazar</button>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contracting;