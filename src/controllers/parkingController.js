const ParkingRecord = require('../models/ParkingRecord');
const VehicleType = require('../models/VehicleType');
const { diffInMinutes, formatDuration } = require('../utils/time');

async function index(req, res, next) {
  try {
    const [active, vehicleTypes] = await Promise.all([
      ParkingRecord.findActive(),
      VehicleType.findAll()
    ]);

    const activeWithDuration = active.map((r) => {
      const minutes = diffInMinutes(new Date(r.entry_time), new Date());
      return { ...r, duration: formatDuration(minutes) };
    });

    res.render('parking/index', {
      active: activeWithDuration,
      vehicleTypes,
      msg: req.query.msg,
      msgType: req.query.type
    });
  } catch (err) {
    next(err);
  }
}

async function registerEntry(req, res, next) {
  try {
    const { plate, vehicle_type_id } = req.body;
    const normalizedPlate = (plate || '').trim().toUpperCase();

    if (!normalizedPlate || !vehicle_type_id) {
      return res.redirect('/?msg=' + encodeURIComponent('Placa y tipo de vehiculo son requeridos') + '&type=error');
    }

    const existing = await ParkingRecord.findActiveByPlate(normalizedPlate);
    if (existing) {
      return res.redirect('/?msg=' + encodeURIComponent('Ese vehiculo ya tiene una entrada activa') + '&type=error');
    }

    await ParkingRecord.create({ plate: normalizedPlate, vehicle_type_id });
    res.redirect('/?msg=' + encodeURIComponent('Entrada registrada') + '&type=success');
  } catch (err) {
    next(err);
  }
}

async function registerExit(req, res, next) {
  try {
    const record = await ParkingRecord.findById(req.params.id);
    if (!record || record.exit_time) {
      return res.redirect('/?msg=' + encodeURIComponent('Registro no valido') + '&type=error');
    }

    const exitTime = new Date();
    const minutes = diffInMinutes(new Date(record.entry_time), exitTime);
    const rate = parseFloat(record.rate_per_minute);
    const amount = Math.round(minutes * rate * 100) / 100;

    await ParkingRecord.registerExit(record.id, { exit_time: exitTime, amount_charged: amount });

    res.redirect(
      '/?msg=' + encodeURIComponent(`Salida registrada. Total a pagar: $${amount.toFixed(2)}`) + '&type=success'
    );
  } catch (err) {
    next(err);
  }
}

module.exports = { index, registerEntry, registerExit };
