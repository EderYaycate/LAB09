const express = require('express');
const router = express.Router();
const Categoria = require('../models/categoria.model');

// GET todas
router.get('/', async (req, res) => {
  try {
    const data = await Categoria.find();
    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET por id
router.get('/:id', async (req, res) => {
  try {
    const data = await Categoria.findById(req.params.id);
    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST crear
router.post('/', async (req, res) => {
  try {
    const data = await Categoria.create(req.body);
    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT actualizar
router.put('/:id', async (req, res) => {
  try {
    const data = await Categoria.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE eliminar
router.delete('/:id', async (req, res) => {
  try {
    await Categoria.findByIdAndDelete(req.params.id);
    res.json({ message: 'Eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;