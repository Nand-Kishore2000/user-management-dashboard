const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const userController = require('../controllers/userController');

const userValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').trim().isEmail().withMessage('Valid email is required'),
  body('phone').optional().trim(),
  body('company').optional().trim(),
  body('address.street').optional().trim(),
  body('address.city').optional().trim(),
  body('address.zipcode').optional().trim(),
  body('address.geo.lat').optional().trim(),
  body('address.geo.lng').optional().trim()
];

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/', userValidation, userController.createUser);
router.put('/:id', userValidation, userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
