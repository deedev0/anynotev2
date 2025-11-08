const express = require('express');
const AuthController = require('../controllers/AuthController');

const router = express.Router();

router.post('/api/authentications', AuthController.login);
router.put('/api/authentications', AuthController.reLogin);
router.delete('/api/authentications', AuthController.logout);

module.exports = router;
