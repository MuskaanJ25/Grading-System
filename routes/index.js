import express from 'express';

import userRoutes from './user.routes.js';
import courseRoutes from './course.routes.js';
import studentRoutes from './student.routes.js';

const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Grading System API is running',
        timestamp: new Date().toISOString()
    });
});

// Mount all routes
router.use(userRoutes);
router.use(courseRoutes);
router.use(studentRoutes);

export default router;