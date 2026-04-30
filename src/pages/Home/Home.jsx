import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import JobCard from '../../components/JobCard/JobCard';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('Todos');

  // 1. Protección de Ruta: Verificar sesión
  const user = JSON.parse(localStorage.getItem('userSession'));

  useEffect(() => {
    if (!user) {
      // Si no hay usuario, directo al login
      navigate('/Login');
    }
  }, [user, navigate]);

  // 2. Conectar con las vacantes reales del Reclutador (LocalStorage)
  // Usamos la misma llave 'LISTA_VACANTES' que en el componente de Contracting
  const [storedVacancies] = useLocalStorage('LISTA_VACANTES', []);

  // Vacantes por defecto (solo se muestran si el LocalStorage está vacío)
  const defaultVacancies = [
    { id: 1, position: 'Desarrollador Java Junior', department: 'Tecnología', type: 'Término Indefinido', salary: 3500000, description: 'Buscamos talento con conocimientos en Spring Boot.' },
    { id: 2, position: 'Frontend Developer (React)', department: 'Diseño', type: 'Prestación de Servicios', salary: 4000000, description: 'Únete a nuestro equipo para crear interfaces increíbles.' }
  ];

  // Combinamos las guardadas con las de por defecto para que la página no se vea vacía al inicio
  const allVacancies = storedVacancies.length > 0 ? storedVacancies : defaultVacancies;

  // 3. Lógica de filtrado mejorada
  const filteredVacancies = allVacancies.filter(job => {
    const title = job.position || job.title; // Soporta ambos nombres de propiedad
    const matchesSearch = title?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = filterDept === 'Todos' || job.department === filterDept;
    return matchesSearch && matchesDept;
  });

  // Si no hay usuario, no renderizamos nada mientras el useEffect redirige
  if (!user) return null;

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Ofertas Disponibles</h1>
        <p>Encuentra tu próximo reto profesional en Medellín</p>
      </header>

      <section className="search-section">
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Buscar por cargo (ej: Java, React...)" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-chips">
          {['Todos', 'Tecnología', 'Diseño', 'Talento Humano'].map(dept => (
            <button 
              key={dept}
              className={`chip ${filterDept === dept ? 'active' : ''}`}
              onClick={() => setFilterDept(dept)}
            >
              {dept}
            </button>
          ))}
        </div>
      </section>

      <div className="vacancies-grid">
        {filteredVacancies.length > 0 ? (
          filteredVacancies.map(job => (
            <JobCard key={job.id} job={job} />
          ))
        ) : (
          <p className="no-results">No se encontraron vacantes con esos filtros.</p>
        )}
      </div>
    </div>
  );
};

export default Home;