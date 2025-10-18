
import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';

export const Project = sequelize.define('Project', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nombre: { type: DataTypes.STRING(120), allowNull: false },
  descripcion: { type: DataTypes.TEXT, allowNull: true },
  estado: { type: DataTypes.STRING(50), defaultValue: 'activo' },
  fecha_inicio: { type: DataTypes.DATEONLY, allowNull: true },
  fecha_fin: { type: DataTypes.DATEONLY, allowNull: true }
}, {
  tableName: 'proyectos',
  timestamps: false
});
