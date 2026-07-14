const VehicleType = require('../models/VehicleType');

async function index(req, res, next) {
  try {
    const vehicleTypes = await VehicleType.findAll();
    res.render('vehicleTypes/index', {
      vehicleTypes,
      msg: req.query.msg,
      msgType: req.query.type
    });
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const { name, rate_per_minute } = req.body;
    if (!name || rate_per_minute === undefined || rate_per_minute === '') {
      return res.redirect('/tipos-vehiculo?msg=' + encodeURIComponent('Nombre y tarifa son requeridos') + '&type=error');
    }

    await VehicleType.create({ name: name.trim(), rate_per_minute: parseFloat(rate_per_minute) });
    res.redirect('/tipos-vehiculo?msg=' + encodeURIComponent('Tipo de vehiculo agregado') + '&type=success');
  } catch (err) {
    if (err.code === '23505') {
      return res.redirect('/tipos-vehiculo?msg=' + encodeURIComponent('Ya existe un tipo con ese nombre') + '&type=error');
    }
    next(err);
  }
}

async function editForm(req, res, next) {
  try {
    const vehicleType = await VehicleType.findById(req.params.id);
    if (!vehicleType) {
      return res.redirect('/tipos-vehiculo?msg=' + encodeURIComponent('Tipo no encontrado') + '&type=error');
    }
    res.render('vehicleTypes/edit', { vehicleType });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const { name, rate_per_minute } = req.body;
    await VehicleType.update(req.params.id, {
      name: (name || '').trim(),
      rate_per_minute: parseFloat(rate_per_minute)
    });
    res.redirect('/tipos-vehiculo?msg=' + encodeURIComponent('Tipo actualizado') + '&type=success');
  } catch (err) {
    if (err.code === '23505') {
      return res.redirect('/tipos-vehiculo?msg=' + encodeURIComponent('Ya existe un tipo con ese nombre') + '&type=error');
    }
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await VehicleType.remove(req.params.id);
    res.redirect('/tipos-vehiculo?msg=' + encodeURIComponent('Tipo eliminado') + '&type=success');
  } catch (err) {
    if (err.code === '23503') {
      return res.redirect(
        '/tipos-vehiculo?msg=' + encodeURIComponent('No se puede eliminar: tiene registros de estacionamiento asociados') + '&type=error'
      );
    }
    next(err);
  }
}

module.exports = { index, create, editForm, update, remove };
