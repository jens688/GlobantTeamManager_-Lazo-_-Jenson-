
import { User } from './user.js';
import { Project } from './project.js';
import { Assignment } from './assignment.js';

User.hasMany(Assignment, { foreignKey: 'id_usuario', onDelete: 'CASCADE' });
Assignment.belongsTo(User, { foreignKey: 'id_usuario' });

Project.hasMany(Assignment, { foreignKey: 'id_proyecto', onDelete: 'CASCADE' });
Assignment.belongsTo(Project, { foreignKey: 'id_proyecto' });

export { User, Project, Assignment };
