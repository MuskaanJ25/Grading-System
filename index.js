/**
 * @deprecated This file is replaced by the new modular structure.
 * Please use routes in the routes/ directory instead.
 */

import express from 'express';

// Redirect old routes to new API structure
const router = express.Router();

// Map old routes to new structure
const mapOldRoute = (oldPath, newPath) => {
    router.all(oldPath, (req, res, next) => {
        // Add /api/v1 prefix and redirect
        const newUrl = req.originalUrl.replace(oldPath, `/api/v1${newPath}`);
        res.redirect(301, newUrl);
    });
};

// Map old user routes
mapOldRoute('/user/student', '/users/students');
mapOldRoute('/user/professor', '/users/professors');
mapOldRoute('/user/admin', '/users/admins');
mapOldRoute('/user/:user_id', '/users/:user_id');

// Map old course routes
mapOldRoute('/courses', '/courses');
mapOldRoute('/courses/:course_id', '/courses/:course_id');

// Map old student routes
mapOldRoute('/student/grade/:user_id', '/students/:user_id/grades');
mapOldRoute('/student/rating', '/students/ratings');
mapOldRoute('/student/course', '/students/courses');

router.post('/authenticate/user', (req, res, next) => {
    res.redirect(301, '/api/v1/auth/login');
});

export default router;