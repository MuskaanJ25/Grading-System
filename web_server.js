import db from './connections.js';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';

import routes from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Trust proxy for production deployments
app.set('trust proxy', 1);

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));

// Request logging
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from frontend build (production)
app.use('/assets', express.static(path.join(__dirname, 'frontend/dist/assets')));

// API Routes - all prefixed with /api/v1
app.use('/api/v1', routes);

// Serve frontend for SPA routing (must be after API routes)
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'frontend/dist')));
    
    app.get('*', (req, res) => {
        // Don't serve frontend for API routes
        if (req.path.startsWith('/api') || req.path.startsWith('/assets')) {
            return notFoundHandler(req, res);
        }
        res.sendFile(path.join(__dirname, 'frontend/dist/index.html'));
    });
}

// Serve development frontend placeholder
if (process.env.NODE_ENV !== 'production') {
    app.get('/', (req, res) => {
        res.json({
            message: 'Grading System API',
            status: 'running',
            docs: '/api/v1/health',
            frontend: 'See frontend/ directory for UI'
        });
    });
}

// 404 handler for unmatched routes
app.use(notFoundHandler);

// Global error handler (must be last)
app.use(errorHandler);

// Database connection and server startup
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        // Test database connection
        await db.authenticate();
        console.log('✓ Database connection established');
        
        // Start server
        app.listen(PORT, () => {
            console.log(`✓ Server running on port ${PORT}`);
            console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
            console.log(`✓ API Base URL: http://localhost:${PORT}/api/v1`);
            console.log(`✓ Health Check: http://localhost:${PORT}/api/v1/health`);
        });
    } catch (error) {
        console.error('✗ Failed to start server:', error);
        process.exit(1);
    }
};

startServer();

// Handle graceful shutdown
process.on('SIGINT', async () => {
    console.log('\nShutting down gracefully...');
    await db.close();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    console.log('\nShutting down gracefully...');
    await db.close();
    process.exit(0);
});

export default app;