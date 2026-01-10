const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try {
        const token = req.cookies.token;

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = {
            id: decoded.userID,
            email:decoded.email
        }
        next();
        // console.log(decoded);
    } catch (error) {
        console.log(error);
        return res.redirect('/auth/login')
    }
}

module.exports = authMiddleware;