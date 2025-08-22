const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers["authorization"]; // correct way
    // console.log("Authorization Header:", req.headers['authorization']);

    const token = authHeader && authHeader.split(" ")[1];

    if (token == null) {
        return res.status(401).json({ message: "Authentication token required" });
    }

    jwt.verify(token, "bookStore1223", (err, user) => {
        if (err) {
            console.log(err)
            return res.status(403).json({ message: "Token expired or invalid. Please sign in again" });
        }
    
        req.user = user; // Now available in routes
        next();
    });
};

module.exports = { authenticateToken };
