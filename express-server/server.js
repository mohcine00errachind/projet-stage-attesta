const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Connexion MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'attesta'
});

db.connect((err) => {
  if (err) {
    console.error('❌ Erreur de connexion à la base de données :', err);
  } else {
    console.log('✅ Connecté à la base de données MySQL.');
  }
});
app.get('/etudiants', (req, res) => {
  const query = `
    SELECT
    etu.date_jury,
    etu.annee_premiere_reussite,
    etu.annee_obtention_diplome,
      etu.id AS etudiant_id,
      etu.nom AS etudiant_nom,
      etu.prenom AS etudiant_prenom,
      etu.cin,
      etu.date_naissance,
      etu.lieu_naissance,
      etu.ecole_id,
      ec.nom AS ecole_nom,
      emp.id AS employee_id,
      emp.nom AS employee_nom,
      emp.prenom AS employee_prenom,
      emp.qualite
    FROM etudiant etu
    LEFT JOIN ecole ec ON etu.ecole_id = ec.id
    LEFT JOIN employee emp ON emp.ecole_id = ec.id
    ORDER BY etu.id, emp.id;
  `;

  db.query(query, (err, rows) => {
    if (err) {
      console.error('Erreur lors de l\'exécution de la requête :', err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    const studentsMap = new Map();

    rows.forEach(row => {
      if (!studentsMap.has(row.etudiant_id)) {
        studentsMap.set(row.etudiant_id, {
          date_jury:row.date_jury,
          id: row.etudiant_id,
          annee_premiere_reussite: row.annee_premiere_reussite,
          annee_obtention_diplome: row.annee_obtention_diplome,
          nom: row.etudiant_nom,
          prenom: row.etudiant_prenom,
          cin: row.cin,
          date_naissance: row.date_naissance,
          lieu_naissance: row.lieu_naissance,
          ecole_id: row.ecole_id,
          ecole_nom: row.ecole_nom,
          employees: [],
        });
      }

      if (row.employee_id) {
        studentsMap.get(row.etudiant_id).employees.push({
          id: row.employee_id,
          nom: row.employee_nom,
          prenom: row.employee_prenom,
          qualite: row.qualite,
        });
      }
    });

    res.json(Array.from(studentsMap.values()));
  });
});


// ✅ Route pour récupérer les employés d'une école
app.get('/employees/by-ecole/:ecoleId', (req, res) => {
  const ecoleId = req.params.ecoleId;
  const sql = 'SELECT * FROM Employee WHERE ecole_id = ?';
  db.query(sql, [ecoleId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// GET toutes les écoles
app.get('/ecoles', (req, res) => {
  db.query('SELECT * FROM Ecole', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// POST nouvelle école
app.post('/ecoles', (req, res) => {
  const { nom, adresse } = req.body;
  db.query('INSERT INTO Ecole (nom, adresse) VALUES (?, ?)', [nom, adresse], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id: result.insertId, nom, adresse });
  });
});

// PUT mise à jour école
app.put('/ecoles/:id', (req, res) => {
  const { id } = req.params;
  const { nom, adresse } = req.body;
  db.query('UPDATE Ecole SET nom = ?, adresse = ? WHERE id = ?', [nom, adresse, id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id, nom, adresse });
  });
});

// DELETE école
app.delete('/ecoles/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM Ecole WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: `École ID ${id} supprimée.` });
  });
});

// 📌 GET all employees
app.get('/employees', (req, res) => {
  db.query('SELECT * FROM Employee', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// 📌 GET single employee by ID
app.get('/employees/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM Employee WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results[0]);
  });
});

// 📌 POST create new employee
app.post('/employees', (req, res) => {
  const { nom, prenom, qualite, ecole_id } = req.body;
  db.query(
    'INSERT INTO Employee (nom, prenom, qualite, ecole_id) VALUES (?, ?, ?, ?)',
    [nom, prenom, qualite, ecole_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ id: result.insertId, nom, prenom, qualite, ecole_id });
    }
  );
});

// 📌 PUT update employee
app.put('/employees/:id', (req, res) => {
  const { id } = req.params;
  const { nom, prenom, qualite, ecole_id } = req.body;
  db.query(
    'UPDATE Employee SET nom = ?, prenom = ?, qualite = ?, ecole_id = ? WHERE id = ?',
    [nom, prenom, qualite, ecole_id, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ id, nom, prenom, qualite, ecole_id });
    }
  );
});

// 📌 DELETE employee
app.delete('/employees/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM Employee WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: `Employé ID ${id} supprimé.` });
  });
});

// Test route
app.get("/", (req, res) => res.json({ message: 'Bienvenue sur le serveur Employé' }));

// Démarrage
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
