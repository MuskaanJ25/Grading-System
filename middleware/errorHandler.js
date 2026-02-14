/**
 * Centralized error handling middleware
 */
export const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);

    // Default error
    const statusCode = err.statusCode || err.status || 500;
    const errorCode = err.code || 'INTERNAL_ERROR';
    const message = err.message || 'An unexpected error occurred';
    const details = process.env.NODE_ENV === 'development' ? err.stack : undefined;

    // Handle specific error types
    if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({
            error: {
                code: 'VALIDATION_ERROR',
                message: 'Validation failed',
                details: err.errors.map(e => ({
                    field: e.path,
                    message: e.message
                }))
            }
        });
    }

    if (err.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).json({
            error: {
                code: 'DUPLICATE_ENTRY',
                message: 'A record with this information already exists',
                details: err.errors.map(e => ({
                    field: e.path,
                    message: e.message
                }))
            }
        });
    }

    if (err.name === 'SequelizeForeignKeyConstraintError') {
        return res.status(400).json({
            error: {
                code: 'FOREIGN_KEY_ERROR',
                message: 'Referenced record does not exist'
            }
        });
    }

    if (err.name === 'SequelizeDatabaseError') {
        return res.status(500).json({
            error: {
                code: 'DATABASE_ERROR',
                message: 'Database operation failed',
                details: process.env.NODE_ENV === 'development' ? err.message : undefined
            }
        });
    }

    // Default response
    res.status(statusCode).json({
        error: {
            code: errorCode,
            message: message,
            ...(details && { details })
        }
    });
};

/**
 * 404 Not Found handler
 */
export const notFoundHandler = (req, res) => {
    res.status(404).json({
        error: {
            code: 'NOT_FOUND',
            message: `Route ${req.method} ${req.path} not found`
        }
    });
};

/**
 * Async handler wrapper to catch errors in async route handlers
 */
export const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};