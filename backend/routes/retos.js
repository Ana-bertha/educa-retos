const express = require('express');
const router = express.Router();
const db = require('../database/connection');

// Ruta para obtener retos
router.get('/', (req, res) => {
  db.query('SELECT * FROM retos', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error al obtener retos' });
    res.json(results);
  });
});

// Ruta para insertar retos ()
router.post('/', (req, res) => {
  const { titulo, descripcion, pista_visual, respuesta_correcta } = req.body;
  const query = 'INSERT INTO retos (titulo, descripcion, pista_visual, respuesta_correcta) VALUES (?, ?, ?, ?)';
  db.query(query, [titulo, descripcion, pista_visual, respuesta_correcta], (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al insertar reto' });
    res.status(201).json({ mensaje: 'Reto creado exitosamente', id: result.insertId });
  });
});

//  Esta línea siempre va al final
module.exports = router;