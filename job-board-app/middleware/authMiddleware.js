const jwt = require('jsonwebtoken');

const JWT_SECRET = 'jobportal_secret_key_123';

const authMiddleware = (req, res, next) => {

    console.log("========== AUTH MIDDLEWARE ==========");

    const authHeader = req.header('Authorization');

    console.log("Authorization Header:", authHeader);

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        console.log("No Authorization Header Found");
        return res.status(401).json({ message: "No token" });
    }

    try {

        const token = authHeader.split(' ')[1];

        console.log("Token:", token);

        const decoded = jwt.verify(token, JWT_SECRET);

        console.log("Decoded:", decoded);

        req.user = decoded;

        next();

    } catch (err) {

        console.log("JWT ERROR:", err.message);

        return res.status(401).json({
            message: "Token is not valid"
        });
    }
};

module.exports = authMiddleware;