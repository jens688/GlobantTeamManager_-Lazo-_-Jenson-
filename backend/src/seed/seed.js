
import bcrypt from 'bcryptjs';
import { User, Project } from '../models/index.js';

export default async function seed() {
  // Admin user
  const adminEmail = 'admin@globant.pe';
  let admin = await User.findOne({ where: { correo: adminEmail } });
  if (!admin) {
    const hash = await bcrypt.hash('Admin123*', 10);
    admin = await User.create({
      nombre: 'Admin',
      correo: adminEmail,
      password: hash,
      rol: 'admin'
    });
    console.log('Seed: admin creado (admin@globant.pe / Admin123*)');
  }

  // Proyectos mínimos si tabla está vacía
  const count = await Project.count();
  if (count === 0) {
    await Project.bulkCreate([
      { nombre: 'Onboarding Portal', descripcion: 'Portal interno HR', estado: 'activo' },
      { nombre: 'Data Lake', descripcion: 'Ingesta y KPIs', estado: 'activo' }
    ]);
    console.log('Seed: proyectos base creados');
  }
}
