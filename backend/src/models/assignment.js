
import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';

export const Assignment = sequelize.define('Assignment', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  rol: { type: DataTypes.STRING(60), allowNull: false },
  horas_semana: { type: DataTypes.INTEGER, defaultValue: 20 }
}, {
  tableName: 'asignaciones',
  timestamps: false
});
