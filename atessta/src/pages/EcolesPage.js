import React, { useState, useEffect } from 'react';

const API = 'http://localhost:3001/ecoles';

export default function EcolesPage() {
  const [ecoles, setEcoles] = useState([]);
  const [form, setForm] = useState({ nom: '', adresse: '' });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetchEcoles();
  }, []);

  const fetchEcoles = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setEcoles(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setForm({ nom: '', adresse: '' });
    fetchEcoles();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchEcoles();
  };

  const handleEditClick = (ecole) => {
    setEditingId(ecole.id);
    setEditData(ecole);
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    await fetch(`${API}/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editData)
    });
    setEditingId(null);
    fetchEcoles();
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">🏫 Gestion des Écoles</h2>

      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-2 mb-6">
        <input name="nom" placeholder="Nom de l'école" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} className="border p-2 rounded w-full" required />
        <input name="adresse" placeholder="Adresse" value={form.adresse} onChange={(e) => setForm({ ...form, adresse: e.target.value })} className="border p-2 rounded w-full" required />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">➕ Ajouter</button>
      </form>

      <ul className="space-y-3">
        {ecoles.map((ecole) => (
          <li key={ecole.id} className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-50 p-4 rounded border">
            {editingId === ecole.id ? (
              <div className="flex flex-col md:flex-row gap-2 w-full">
                <input name="nom" value={editData.nom} onChange={handleEditChange} className="border p-1 rounded" />
                <input name="adresse" value={editData.adresse} onChange={handleEditChange} className="border p-1 rounded" />
                <button onClick={handleSave} className="bg-blue-600 text-white px-3 py-1 rounded">💾 Enregistrer</button>
              </div>
            ) : (
              <>
                <div>
                  <p className="font-medium text-gray-800">{ecole.nom}</p>
                  <p className="text-sm text-gray-600">{ecole.adresse}</p>
                </div>
                <div className="flex gap-3 mt-2 md:mt-0">
                  <button onClick={() => handleEditClick(ecole)} className="text-blue-600 hover:underline">✏️ Modifier</button>
                  <button onClick={() => handleDelete(ecole.id)} className="text-red-600 hover:underline">🗑️ Supprimer</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
