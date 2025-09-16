import React, { useState, useEffect } from 'react';

const API_EMPLOYEES = 'http://localhost:3001/employees';
const API_ECOLES = 'http://localhost:3001/ecoles';

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [ecoles, setEcoles] = useState([]);
  const [form, setForm] = useState({ nom: '', prenom: '', qualite: '', ecole_id: '' });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetchEmployees();
    fetchEcoles();
  }, []);

  const fetchEmployees = async () => {
    const res = await fetch(API_EMPLOYEES);
    const data = await res.json();
    setEmployees(data);
  };

  const fetchEcoles = async () => {
    const res = await fetch(API_ECOLES);
    const data = await res.json();
    setEcoles(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(API_EMPLOYEES, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setForm({ nom: '', prenom: '', qualite: '', ecole_id: '' });
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    await fetch(`${API_EMPLOYEES}/${id}`, { method: 'DELETE' });
    fetchEmployees();
  };

  const handleEditClick = (emp) => {
    setEditingId(emp.id);
    setEditData(emp);
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    await fetch(`${API_EMPLOYEES}/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editData)
    });
    setEditingId(null);
    fetchEmployees();
  };

  return (
    <div className=" mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4 text-black">👩‍💼 Gestion des Employés</h2>

      {/* Formulaire d'ajout */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        <input name="nom" placeholder="Nom" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} className="input input-bordered w-full" required />
        <input name="prenom" placeholder="Prénom" value={form.prenom} onChange={(e) => setForm({ ...form, prenom: e.target.value })} className="input input-bordered w-full" required />
        <input name="qualite" placeholder="Qualité" value={form.qualite} onChange={(e) => setForm({ ...form, qualite: e.target.value })} className="input input-bordered w-full" required />
        <select name="ecole_id" value={form.ecole_id} onChange={(e) => setForm({ ...form, ecole_id: e.target.value })} className="select select-bordered w-full" required>
          <option value="">-- École --</option>
          {ecoles.map((e) => (
            <option key={e.id} value={e.id}>{e.nom}</option>
          ))}
        </select>
        <button type="submit" className="btn btn-primary">Ajouter</button>
      </form>

      {/* Tableau des employés */}
      <div className="overflow-x-auto">
        <table className="table  w-full">
          <thead className="bg-base-200">
            <tr>
              <th style={{borderRadius:"0",fontWeight:"bold" }}>ID</th>
              <th style={{borderRadius:"0",fontWeight:"bold" }}>Nom</th>
              <th style={{borderRadius:"0",fontWeight:"bold" }}>Prénom</th>
              <th style={{borderRadius:"0",fontWeight:"bold" }}>Qualité</th>
              <th style={{borderRadius:"0",fontWeight:"bold" }}>École</th>
              <th style={{borderRadius:"0",fontWeight:"bold" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className='bg-[#232323]'>
                <td>{emp.id}</td>
                {editingId === emp.id ? (
                  <>
                    <td><input name="nom" value={editData.nom} onChange={handleEditChange} className="input input-sm input-bordered w-full" /></td>
                    <td><input name="prenom" value={editData.prenom} onChange={handleEditChange} className="input input-sm input-bordered w-full" /></td>
                    <td><input name="qualite" value={editData.qualite} onChange={handleEditChange} className="input input-sm input-bordered w-full" /></td>
                    <td>
                      <select name="ecole_id" value={editData.ecole_id} onChange={handleEditChange} className="select select-sm select-bordered w-full">
                        <option value="">-- École --</option>
                        {ecoles.map((e) => (
                          <option key={e.id} value={e.id}>{e.nom}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button onClick={handleSave} className="btn btn-success btn-sm mr-1">💾</button>
                      <button onClick={() => setEditingId(null)} className="btn btn-ghost btn-sm">❌</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{emp.nom}</td>
                    <td>{emp.prenom}</td>
                    <td>{emp.qualite}</td>
                    <td>{emp.ecole_id}</td>
                    <td>
                      <button onClick={() => handleEditClick(emp)} className="btn btn-outline btn-sm btn-info mr-1">✏️</button>
                      <button onClick={() => handleDelete(emp.id)} className="btn btn-outline btn-sm btn-error">🗑️</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
