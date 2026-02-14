import express from 'express';
import { studentController } from '../controllers/student.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { validate, schemas } from '../middleware/validate.js';

const router = express.Router();

/**
 * @route   GET /api/v1/students/:user_id/grades
 * @desc    Get student grades
 * @access  Private (Admin, Professor, or self)
 */
router.get('/students/:user_id/grades', requireAuth, studentController.getGrade);

/**
 * @route   PATCH /api/v1/students/grades
 * @desc    Assign grade to student
 * @access  Private (Professor only)
 */
router.patch('/students/grades', requireAuth, requireRole(['Professor']), validate(schemas.assignGrade), studentController.assignGrade);

/**
 * @route   PATCH /api/v1/students/ratings
 * @desc    Rate a course
 * @access  Private (Student only)
 */
router.patch('/students/ratings', requireAuth, requireRole(['Student']), validate(schemas.rateCourse), studentController.rateCourse);

/**
 * @route   PUT /api/v1/students/courses
 * @desc    Register for a course
 * @access  Private (Student only)
 */
router.put('/students/courses', requireAuth, requireRole(['Student']), validate(schemas.registerCourse), studentController.registerForCourse);

/**
 * @route   DELETE /api/v1/students/courses
 * @desc    Unregister from a course
 * @access  Private (Admin or Student themselves)
 */
router.delete('/students/courses', requireAuth, validate(schemas.unregisterCourse), studentController.unregisterCourse);

export default router;