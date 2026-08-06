const User = require('../models/User');
const { validationResult } = require('express-validator');

exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().lean();
    res.json(users);
  } catch (err) {
    next(err);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).lean();
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
};

exports.createUser = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const pick = (obj, fields) =>
      fields.reduce((acc, f) => {
        if (obj[f] !== undefined) acc[f] = obj[f];
        return acc;
      }, {});

    const allowed = ['name', 'email', 'phone', 'company', 'address'];
    const payload = pick(req.body, allowed);

    const user = new User(payload);
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'Email already exists' });
    next(err);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const pick = (obj, fields) =>
      fields.reduce((acc, f) => {
        if (obj[f] !== undefined) acc[f] = obj[f];
        return acc;
      }, {});

    const allowed = ['name', 'email', 'phone', 'company', 'address'];
    const payload = pick(req.body, allowed);

    const user = await User.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'Email already exists' });
    next(err);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};
