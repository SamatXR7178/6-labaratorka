const jwt = require('jsonwebtoken');

module.exports = function(roles) {
    return function (req, res, next) {
        try {
            const token = req.headers.authorization.split(' ')[1];
            if (!token) return res.status(403).json({ message: "Пользователь не авторизован" });

            const { role: userRole } = jwt.verify(token, process.env.JWT_SECRET);
            if (!roles.includes(userRole)) {
                return res.status(403).json({ message: "У вас нет доступа" });
            }
            next();
        } catch (e) {
            return res.status(403).json({ message: "Пользователь не авторизован" });
        }
    }
};