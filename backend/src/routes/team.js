
import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { User, Assignment, Project } from '../models/index.js';

const router = Router();
router.use(auth);

// Listado básico de usuarios y sus asignaciones
router.get('/users', async (req, res) => {
  const users = await User.findAll({
    attributes: ['id', 'nombre', 'correo', 'rol']
  });
  res.json(users);
});

router.get('/assignments', async (req, res) => {
  const items = await Assignment.findAll({
    include: [
      { model: User, attributes: ['id', 'nombre', 'rol'] },
      { model: Project, attributes: ['id', 'nombre', 'estado'] }
    ]
  });
  res.json(items);
});

export default router;
