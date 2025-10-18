
import { Router } from 'express';
import { Project } from '../models/index.js';
import { auth } from '../middleware/auth.js';

const router = Router();

// Todas protegidas
router.use(auth);

router.get('/', async (req, res) => {
  const items = await Project.findAll({ order: [['id', 'DESC']] });
  res.json(items);
});

router.post('/', async (req, res) => {
  const { nombre, descripcion, estado, fecha_inicio, fecha_fin } = req.body;
  if (!nombre) return res.status(400).json({ error: 'nombre es requerido' });
  const created = await Project.create({ nombre, descripcion, estado, fecha_inicio, fecha_fin });
  res.status(201).json(created);
});

router.put('/:id', async (req, res) => {
  const id = req.params.id;
  const found = await Project.findByPk(id);
  if (!found) return res.status(404).json({ error: 'No encontrado' });
  await found.update(req.body);
  res.json(found);
});

router.delete('/:id', async (req, res) => {
  const id = req.params.id;
  const found = await Project.findByPk(id);
  if (!found) return res.status(404).json({ error: 'No encontrado' });
  await found.destroy();
  res.json({ ok: true });
});

export default router;
