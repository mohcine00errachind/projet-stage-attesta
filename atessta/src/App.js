import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import EmployeesPage from './pages/EmployeesPage';
import EcolesPage from './pages/EcolesPage';
import EtudiantsPage from './pages/EtudiantsPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen p-6">
        <nav className="mb-6 flex gap-4">
          <Link to="/employees" className="text-blue-600 hover:underline">👨‍🏫 Employés</Link>
          <Link to="/ecoles" className="text-green-600 hover:underline">🏫 Écoles</Link>
          <Link to="/etudiants" className="text-blue-600 hover:underline">👨‍🏫 Etudiants</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/employees" />} />
          <Route path="/etudiants" element={<EtudiantsPage />} />
          <Route path="/employees" element={<EmployeesPage />} />
          <Route path="/ecoles" element={<EcolesPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
