-- Tipos de vehiculo iniciales requeridos por el negocio
INSERT INTO vehicle_types (name, rate_per_minute) VALUES
  ('Oficial', 0.00),
  ('Residente', 1.00),
  ('No Residente', 3.00)
ON CONFLICT (name) DO NOTHING;
