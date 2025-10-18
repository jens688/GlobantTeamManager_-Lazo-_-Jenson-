
-- Seed de proyectos demo
INSERT INTO proyectos (nombre, descripcion, estado, fecha_inicio) VALUES
('Plataforma E‑Commerce', 'Tienda y pagos', 'activo', CURDATE()),
('App Movil Salud', 'Seguimiento pacientes', 'en pausa', CURDATE() - INTERVAL 15 DAY),
('BI Dashboard', 'KPIs gerenciales', 'activo', CURDATE() - INTERVAL 30 DAY);
