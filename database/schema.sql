-- Esquema de base de datos para el sistema de estacionamiento

DROP TABLE IF EXISTS parking_records;
DROP TABLE IF EXISTS vehicle_types;

-- Catalogo de tipos de vehiculo y su tarifa por minuto.
-- Agregar un nuevo tipo de vehiculo (ej. "VIP") solo requiere insertar
-- una fila aqui, sin tocar el codigo de la aplicacion.
CREATE TABLE vehicle_types (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  rate_per_minute NUMERIC(10,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Registro de cada entrada/salida de vehiculo.
CREATE TABLE parking_records (
  id SERIAL PRIMARY KEY,
  plate VARCHAR(20) NOT NULL,
  vehicle_type_id INTEGER NOT NULL REFERENCES vehicle_types(id) ON DELETE RESTRICT,
  entry_time TIMESTAMP NOT NULL DEFAULT NOW(),
  exit_time TIMESTAMP,
  amount_charged NUMERIC(10,2),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Acelera la busqueda de la entrada activa de una placa (exit_time IS NULL)
CREATE INDEX idx_parking_plate_active ON parking_records (plate) WHERE exit_time IS NULL;

-- Acelera los filtros de reportes por rango de fecha/hora
CREATE INDEX idx_parking_entry_time ON parking_records (entry_time);
