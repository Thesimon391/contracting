import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import './MyApplications.css';

const MyApplications = () => {
  // Datos simulados de las postulaciones del usuario logueado
  /*const [applications, setApplications] = useState([
    {
      id: 1,
      position: 'Desarrollador Java Junior',
      company: 'Tech Solutions',
      date: '2026-04-15',
      status: 'ACEPTADO', // Aceptado, Pendiente, Rechazado, Finalizado
      message: '¡Felicidades! Has sido seleccionado. Pronto recibirás el contrato.'
    },
    {
      id: 2,
      position: 'Frontend React Developer',
      company: 'Innovate SA',
      date: '2026-04-20',
      status: 'PENDIENTE',
      message: 'Tu perfil está siendo revisado por el equipo técnico.'
    },
    {
      id: 3,
      position: 'Analista de Sistemas',
      company: 'Global Corp',
      date: '2026-04-10',
      status: 'FINALIZADO',
      message: 'La vacante ha sido cerrada. Gracias por participar.'
    }
  ]);*/

  // Función para determinar el estilo de la etiqueta según el estado
  /*const getStatusClass = (status) => {
    switch (status) {
      case 'ACEPTADO': return 'status-success';
      case 'PENDIENTE': return 'status-warning';
      case 'RECHAZADO': return 'status-danger';
      case 'FINALIZADO': return 'status-neutral';
      default: return '';
    }
  };*/
  // 1. Obtenemos usuario y postulaciones globales
  const user = JSON.parse(localStorage.getItem('userSession'));
  const [allApplications, setAllApplications] = useLocalStorage('LISTA_POSTULADOS', []);

  // 2. Filtramos SOLO las postulaciones que le pertenecen a este usuario
  const myApplications = allApplications.filter(app => app.applicantEmail === user?.email);

  const getStatusClass = (status) => {
    switch (status) {
      case 'ACEPTADO': return 'status-success';
      case 'PENDIENTE': return 'status-warning';
      case 'RECHAZADO': return 'status-danger';
      case 'FINALIZADO': return 'status-neutral';
      default: return '';
    }
  };

  // 3. Función para que el aspirante retire su postulación
  const handleWithdraw = (id) => {
    if(window.confirm("¿Estás seguro de que deseas retirar tu postulación?")) {
      const updatedApplications = allApplications.filter(app => app.id !== id);
      setAllApplications(updatedApplications);
    }
  };

  return (
    <div className="applications-container">
      <header className="applications-header">
        <h1>Mis Postulaciones</h1>
        <p>Sigue en tiempo real el estado de tus procesos de selección.</p>
      </header>

      <div className="applications-list">
        {myApplications.length > 0 ? (
          myApplications.map(app => (
            <div key={app.id} className="application-card">
              <div className="app-card-header">
                <div>
                  <h3 className="app-position">{app.position}</h3>
                  <p className="app-company">{app.company}</p>
                </div>
                <span className={`status-badge ${getStatusClass(app.status)}`}>
                  {app.status}
                </span>
              </div>
              
              <div className="app-card-body">
                <p className="app-date"><strong>Fecha de aplicación:</strong> {app.date}</p>
                <p className="app-message">{app.message}</p>
              </div>

              {/* Controles del Aspirante */}
              <div className="app-card-footer">
                {app.status === 'ACEPTADO' && (
                  <button className="btn-action-primary">Ver Contrato</button>
                )}
                {/* Solo puede retirar si sigue PENDIENTE */}
                {app.status === 'PENDIENTE' && (
                  <button className="btn-action-danger" onClick={() => handleWithdraw(app.id)}>
                    Retirar Postulación
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <p>No tienes postulaciones activas en este momento.</p>
        )}
      </div>
    </div>
  );
};

export default MyApplications;