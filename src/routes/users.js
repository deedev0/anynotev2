const express = require('express');
const UserController = require('../controllers/UserController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/api/users', UserController.getAll);
router.post('/api/users', UserController.create);

router.get('/api/users/:id', UserController.getById);
router.put('/api/users', authMiddleware, UserController.updateById);
router.delete('/api/users', authMiddleware, UserController.deleteById);

module.exports = router;
