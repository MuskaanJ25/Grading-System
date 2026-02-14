import express from 'express';
import { courseController } from '../controllers/course.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { validate, schemas } from '../middleware/validate.js';

const router = express.Router();

/**
 * @route   GET /api/v1/courses
 * @desc    Get all courses
 * @access  Private (All authenticated users)
 */
router.get('/courses', requireAuth, courseController.getAllCourses);

/**
 * @route   GET /api/v1/courses/:course_id
 * @desc    Get course details by ID
 * @access  Private (All authenticated users)
 */
router.get('/courses/:course_id', requireAuth, courseController.getCourseById);

/**
 * @route   GET /api/v1/courses/:course_id/rating
 * @desc    Get course rating
 * @access  Private (All authenticated users)
 */
router.get('/courses/:course_id/rating', requireAuth, courseController.getCourseRating);

/**
 * @route   POST /api/v1/courses
 * @desc    Create new course
 * @access  Private (Admin only)
 */
router.post('/courses', requireAuth, requireRole(['Admin']), validate(schemas.createCourse), courseController.createCourse);

/**
 * @route   DELETE /api/v1/courses/:course_id
 * @desc    Remove course
 * @access  Private (Admin only)
 */
router.delete('/courses/:course_id', requireAuth, requireRole(['Admin']), courseController.removeCourse);

export default router;