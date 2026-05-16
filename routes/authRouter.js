const express = require('express');
const router = express.Router();
const controller = require('../controllers/authController');
const roleMiddleware = require('../middleware/roleMiddleware');

// Публичные маршруты
router.post('/register', controller.register);
router.post('/login', controller.login);

// Маршрут только для админа
router.get('/admin', roleMiddleware(['ADMIN']), (req, res) => {
    res.json({ message: "Секретные данные админа" });
});

module.exports = router;