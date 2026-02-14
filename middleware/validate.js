/**
 * Request validation schemas and middleware
 */

/**
 * Validation middleware factory
 * @param {Object} schema - Validation schema rules
 */
export const validate = (schema) => {
    return (req, res, next) => {
        const errors = [];
        
        // Validate body if in schema
        if (schema.body) {
            for (const [field, rules] of Object.entries(schema.body)) {
                const value = req.body[field];
                
                if (rules.required && (value === undefined || value === null || value === '')) {
                    errors.push({ field, message: `${field} is required` });
                    continue;
                }
                
                if (value !== undefined) {
                    if (rules.type && typeof value !== rules.type) {
                        errors.push({ field, message: `${field} must be of type ${rules.type}` });
                    }
                    
                    if (rules.enum && !rules.enum.includes(value)) {
                        errors.push({ field, message: `${field} must be one of: ${rules.enum.join(', ')}` });
                    }
                    
                    if (rules.min !== undefined && value.length < rules.min) {
                        errors.push({ field, message: `${field} must be at least ${rules.min} characters` });
                    }
                    
                    if (rules.max !== undefined && value.length > rules.max) {
                        errors.push({ field, message: `${field} must be at most ${rules.max} characters` });
                    }
                    
                    if (rules.pattern && !rules.pattern.test(value)) {
                        errors.push({ field, message: `${field} format is invalid` });
                    }
                }
            }
        }
        
        // Validate params if in schema
        if (schema.params) {
            for (const [field, rules] of Object.entries(schema.params)) {
                const value = req.params[field];
                
                if (rules.required && (value === undefined || value === null || value === '')) {
                    errors.push({ field, message: `${field} parameter is required` });
                    continue;
                }
                
                if (value !== undefined) {
                    if (rules.type === 'number' && isNaN(Number(value))) {
                        errors.push({ field, message: `${field} must be a number` });
                    }
                    if (rules.type === 'string' && typeof value !== 'string') {
                        errors.push({ field, message: `${field} must be a string` });
                    }
                }
            }
        }
        
        if (errors.length > 0) {
            return res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Request validation failed',
                    details: errors
                }
            });
        }
        
        next();
    };
};

/**
 * Predefined validation schemas
 */
export const schemas = {
    login: {
        body: {
            user_id: { type: 'number', required: true },
            pswd: { type: 'string', required: true, min: 1 }
        }
    },
    
    createUser: {
        body: {
            user_name: { type: 'string', required: true, min: 1, max: 100 },
            pswd: { type: 'string', required: true, min: 4 },
            role: { type: 'string', required: true, enum: ['Admin', 'Professor', 'Student'] }
        }
    },
    
    createCourse: {
        body: {
            course_id: { type: 'string', required: true, min: 1, max: 50, pattern: /^[A-Z]+\d{3,4}$/ },
            user_id: { type: 'number', required: true },
            rating: { type: 'number', required: false, min: 1, max: 5 }
        }
    },
    
    assignGrade: {
        body: {
            user_id: { type: 'number', required: true },
            course_id: { type: 'string', required: true },
            grade: { type: 'string', required: true, enum: ['A', 'B', 'C', 'D', 'F', 'I', 'W'] }
        }
    },
    
    rateCourse: {
        body: {
            user_id: { type: 'number', required: true },
            course_id: { type: 'string', required: true },
            course_rating: { type: 'number', required: true, min: 1, max: 5 }
        }
    },
    
    registerCourse: {
        body: {
            user_id: { type: 'number', required: true },
            course_id: { type: 'string', required: true }
        }
    },
    
    unregisterCourse: {
        body: {
            user_id: { type: 'number', required: true },
            course_id: { type: 'string', required: true }
        }
    }
};

export default { validate, schemas };