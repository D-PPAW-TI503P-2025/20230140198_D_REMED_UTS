/**
 * Role-based middleware for simulated authentication
 * Checks x-user-role and x-user-id headers
 */

/**
 * Middleware to require admin role
 */
const requireAdmin = (req, res, next) => {
    const userRole = req.headers['x-user-role'];

    if (!userRole) {
        return res.status(401).json({
            success: false,
            message: 'Missing x-user-role header'
        });
    }

    if (userRole !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Access denied. Admin role required.'
        });
    }

    next();
};

/**
 * Middleware to require user role
 */
const requireUser = (req, res, next) => {
    const userRole = req.headers['x-user-role'];
    const userId = req.headers['x-user-id'];

    if (!userRole) {
        return res.status(401).json({
            success: false,
            message: 'Missing x-user-role header'
        });
    }

    if (userRole !== 'user') {
        return res.status(403).json({
            success: false,
            message: 'Access denied. User role required.'
        });
    }

    if (!userId) {
        return res.status(401).json({
            success: false,
            message: 'Missing x-user-id header'
        });
    }

    // Validate userId is a number
    const userIdNum = parseInt(userId);
    if (isNaN(userIdNum) || userIdNum <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid x-user-id. Must be a positive integer.'
        });
    }

    // Attach userId to request for use in controllers
    req.userId = userIdNum;

    next();
};

module.exports = {
    requireAdmin,
    requireUser
};
