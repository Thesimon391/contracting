import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import './index.css';

// PAGINAS
import Home from './pages/Home/Home'; 
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Contracting from './pages/Contracting/Contracting';
import MyApplications from './pages/MyApplications/MyApplications';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ paddingTop: '80px' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/Login" />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/Contracting" element={<Contracting />} />
          <Route path="/Applications" element={<MyApplications />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;