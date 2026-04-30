import React from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage'; // Asegúrate de tener la ruta correcta
import './JobCard.css';

const JobCard = ({ job }) => {
  // 1. Obtenemos el usuario actual y la lista global de postulaciones
  const user = JSON.parse(localStorage.getItem('userSession'));
  const [applications, setApplications] = useLocalStorage('LISTA_POSTULADOS', []);

  const handleApply = () => {
    // Validamos que sea un Aspirante
    if (!user || user.role !== 'Aspirante') {
      alert('Solo los aspirantes registrados pueden postularse.');
      return;
    }

    // Verificamos si ya se postuló a esta vacante para no duplicar
    const alreadyApplied = applications.find(
      app => app.jobId === job.id && app.applicantEmail === user.email
    );

    if (alreadyApplied) {
      alert('Ya te has postulado a esta vacante anteriormente.');
      return;
    }

    // 2. Creamos el objeto de la nueva postulación
    const newApplication = {
      id: Date.now(),
      jobId: job.id,
      position: job.title || job.position,
      company: job.department || 'TechContract', // O el nombre de la empresa si lo tienes
      applicantName: user.name,
      applicantEmail: user.email,
      date: new Date().toISOString().split('T')[0], // Fecha actual YYYY-MM-DD
      status: 'PENDIENTE',
      message: 'Tu perfil está siendo revisado por el equipo técnico.'
    };

    // 3. Guardamos en el LocalStorage
    setApplications([...applications, newApplication]);
    alert(`¡Te has postulado con éxito a: ${newApplication.position}!`);
  };

  return (
    <div className="job-card">
      <div className="job-header">
        <span className="job-badge">{job.contractType || job.type}</span>
        <h3 className="job-title">{job.title || job.position}</h3>
        <p className="job-department">{job.department || 'General'}</p>
      </div>
      
      <div className="job-body">
        <p className="job-location">
          <strong>Ubicación:</strong> {job.location || 'Remoto'}
        </p>
        <p className="job-salary">
          <strong>Salario:</strong> ${new Intl.NumberFormat('es-CO').format(job.salary)}
        </p>
        <p className="job-description">{job.description}</p>
      </div>

      <div className="job-footer">
        {/* Conectamos el botón al evento onClick */}
        <button className="apply-btn" onClick={handleApply}>Postularse ahora</button>
      </div>
    </div>
  );
};

export default JobCard;