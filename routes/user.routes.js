import express from 'express';
import { userController } from '../controllers/user.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { validate, schemas } from '../middleware/validate.js';

const router = express.Router();

/**
 * @route   POST /api/v1/auth/login
 * @desc    Authenticate user (login) - No auth required
 * @access  Public
 */
router.post('/auth/login', validate(schemas.login), userController.authenticateUser);

/**
 * @route   GET /api/v1/users/me
 * @desc    Get current user profile
 * @access  Private (All authenticated users)
 */
router.get('/users/me', requireAuth, userController.getMe);

/**
 * @route   GET /api/v1/users/students
 * @desc    Get all students
 * @access  Private (Admin only)
 */
router.get('/users/students', requireAuth, requireRole(['Admin']), userController.getAllStudents);

/**
 * @route   GET /api/v1/users/professors
 * @desc    Get all professors
 * @access  Private (Admin only)
 */
router.get('/users/professors', requireAuth, requireRole(['Admin']), userController.getAllProfs);

/**
 * @route   GET /api/v1/users/admins
 * @desc    Get all admins
 * @access  Private (Admin only)
 */
router.get('/users/admins', requireAuth, requireRole(['Admin']), userController.getAllAdmins);

/**
 * @route   GET /api/v1/users/:user_id
 * @desc    Get user by ID
 * @access  Private (Admin or self)
 */
router.get('/users/:user_id', requireAuth, userController.getUserById);

/**
 * @route   POST /api/v1/users
 * @desc    Create new user
 * @access  Private (Admin only)
 */
router.post('/users', requireAuth, requireRole(['Admin']), validate(schemas.createUser), userController.createUser);

/**
 * @route   DELETE /api/v1/users/:user_id
 * @desc    Remove user
 * @access  Private (Admin only)
 */
router.delete('/users/:user_id', requireAuth, requireRole(['Admin']), userController.removeUser);

export default router;