const express = require('express');
const router = express.Router();
const Producto = require('../models/producto.model');

// GET todos
router.get('/', async (req, res) => {
  try {
    const data = await Producto.find().populate('categoria');
    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET por id
router.get('/:id', async (req, res) => {
  try {
    const data = await Producto.findById(req.params.id).populate('categoria');
    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST crear
router.post('/', async (req, res) => {
  try {
    const data = await Producto.create(req.body);
    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT actualizar
router.put('/:id', async (req, res) => {
  try {
    const data = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE eliminar
router.delete('/:id', async (req, res) => {
  try {
    await Producto.findByIdAndDelete(req.params.id);
    res.json({ message: 'Eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;