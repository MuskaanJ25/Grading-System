import jwt from "jsonwebtoken";

/**
 * Middleware to verify JWT token and attach user to request
 */
export const requireAuth = (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                error: {
                    code: 'NO_TOKEN',
                    message: 'Access token is required'
                }
            });
        }

        const token = authHeader.split(' ')[1];
        
        if (!token) {
            return res.status(401).json({
                error: {
                    code: 'NO_TOKEN',
                    message: 'Access token is required'
                }
            });
        }

        const decoded = jwt.verify(token, process.env.ACCESS_SECRET);
        
        if (!decoded.user_id) {
            return res.status(401).json({
                error: {
                    code: 'INVALID_TOKEN',
                    message: 'Invalid token format'
                }
            });
        }

        req.user = decoded;
        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(403).json({
                error: {
                    code: 'INVALID_TOKEN',
                    message: 'Invalid or expired token'
                }
            });
        }
        if (error.name === 'TokenExpiredError') {
            return res.status(403).json({
                error: {
                    code: 'TOKEN_EXPIRED',
                    message: 'Token has expired'
                }
            });
        }
        next(error);
    }
};

/**
 * Middleware to check user role
 * @param {string|Array<string>} roles - Role(s) allowed to access
 */
export const requireRole = (roles) => {
    if (!Array.isArray(roles)) {
        roles = [roles];
    }

    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                error: {
                    code: 'UNAUTHENTICATED',
                    message: 'Authentication required'
                }
            });
        }

        if (!req.user.role || !roles.includes(req.user.role)) {
            return res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: `Access denied. Required role(s): ${roles.join(' or ')}`
                }
            });
        }

        next();
    };
};

/**
 * Helper to get user ID from authenticated request
 */
export const getUserId = (req) => {
    return req.user?.user_id;
};

/**
 * Helper to get user role from authenticated request
 */
export const getUserRole = (req) => {
    return req.user?.role;
};

export const requireAuthOnly = requireAuth;