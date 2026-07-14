const pool = require('../config/db');

async function findAll() {
  const { rows } = await pool.query('SELECT * FROM vehicle_types ORDER BY id');
  return rows;
}

async function findById(id) {
  const { rows } = await pool.query('SELECT * FROM vehicle_types WHERE id = $1', [id]);
  return rows[0];
}

async function create({ name, rate_per_minute }) {
  const { rows } = await pool.query(
    'INSERT INTO vehicle_types (name, rate_per_minute) VALUES ($1, $2) RETURNING *',
    [name, rate_per_minute]
  );
  return rows[0];
}

async function update(id, { name, rate_per_minute }) {
  const { rows } = await pool.query(
    'UPDATE vehicle_types SET name = $1, rate_per_minute = $2 WHERE id = $3 RETURNING *',
    [name, rate_per_minute, id]
  );
  return rows[0];
}

async function remove(id) {
  await pool.query('DELETE FROM vehicle_types WHERE id = $1', [id]);
}

module.exports = { findAll, findById, create, update, remove };
