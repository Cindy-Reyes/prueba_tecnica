const pool = require('../config/db');

async function findActive() {
  const { rows } = await pool.query(`
    SELECT pr.*, vt.name AS vehicle_type_name, vt.rate_per_minute
    FROM parking_records pr
    JOIN vehicle_types vt ON vt.id = pr.vehicle_type_id
    WHERE pr.exit_time IS NULL
    ORDER BY pr.entry_time DESC
  `);
  return rows;
}

async function findActiveByPlate(plate) {
  const { rows } = await pool.query(
    'SELECT * FROM parking_records WHERE plate = $1 AND exit_time IS NULL',
    [plate]
  );
  return rows[0];
}

async function findById(id) {
  const { rows } = await pool.query(
    `SELECT pr.*, vt.name AS vehicle_type_name, vt.rate_per_minute
     FROM parking_records pr
     JOIN vehicle_types vt ON vt.id = pr.vehicle_type_id
     WHERE pr.id = $1`,
    [id]
  );
  return rows[0];
}

async function create({ plate, vehicle_type_id }) {
  const { rows } = await pool.query(
    `INSERT INTO parking_records (plate, vehicle_type_id, entry_time)
     VALUES ($1, $2, NOW()) RETURNING *`,
    [plate, vehicle_type_id]
  );
  return rows[0];
}

async function registerExit(id, { exit_time, amount_charged }) {
  const { rows } = await pool.query(
    'UPDATE parking_records SET exit_time = $1, amount_charged = $2 WHERE id = $3 RETURNING *',
    [exit_time, amount_charged, id]
  );
  return rows[0];
}

async function findForReport({ date, from, to }) {
  const start = `${date} ${from}:00`;
  const end = `${date} ${to}:59`;
  const { rows } = await pool.query(
    `SELECT pr.*, vt.name AS vehicle_type_name, vt.rate_per_minute
     FROM parking_records pr
     JOIN vehicle_types vt ON vt.id = pr.vehicle_type_id
     WHERE pr.entry_time BETWEEN $1 AND $2
     ORDER BY pr.entry_time ASC`,
    [start, end]
  );
  return rows;
}

module.exports = {
  findActive,
  findActiveByPlate,
  findById,
  create,
  registerExit,
  findForReport
};
