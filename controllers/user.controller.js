import jwt from 'jsonwebtoken';
import { userService } from '../services/user.service.js';
import { asyncHandler } from '../middleware/errorHandler.js';

/**
 * User Controller - Handles HTTP requests for user operations
 */
export const userController = {
    /**
     * Get all students (Admin only)
     */
    getAllStudents: asyncHandler(async (req, res) => {
        const students = await userService.getAllStudents();
        res.json({
            data: students,
            meta: { count: students.length }
        });
    }),

    /**
     * Get all professors (Admin only)
     */
    getAllProfs: asyncHandler(async (req, res) => {
        const profs = await userService.getAllProfs();
        res.json({
            data: profs,
            meta: { count: profs.length }
        });
    }),

    /**
     * Get all admins (Admin only)
     */
    getAllAdmins: asyncHandler(async (req, res) => {
        const admins = await userService.getAllAdmins();
        res.json({
            data: admins,
            meta: { count: admins.length }
        });
    }),

    /**
     * Get user by ID (Admin only, or own profile)
     */
    getUserById: asyncHandler(async (req, res) => {
        const user_id = parseInt(req.params.user_id);
        const requestingUserId = req.user.user_id;
        
        // Admins can view any user, users can only view themselves
        if (req.user.role !== 'Admin' && requestingUserId !== user_id) {
            return res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'You can only view your own profile'
                }
            });
        }
        
        const user = await userService.getUserById(user_id);
        res.json({ data: user });
    }),

    /**
     * Create new user (Admin only)
     */
    createUser: asyncHandler(async (req, res) => {
        const user = await userService.createUser(req.body);
        res.status(201).json({
            data: user,
            message: 'User created successfully'
        });
    }),

    /**
     * Remove user (Admin only)
     */
    removeUser: asyncHandler(async (req, res) => {
        const user_id = parseInt(req.params.user_id);
        await userService.removeUser(user_id);
        res.json({
            message: 'User removed successfully'
        });
    }),

    /**
     * Authenticate user (login)
     */
    authenticateUser: asyncHandler(async (req, res) => {
        const { user_id, pswd } = req.body;
        
        const user = await userService.authenticateUser(user_id, pswd);
        
        // Create JWT token with user_id and role
        const token = jwt.sign(
            { 
                user_id: user.user_id, 
                role: user.role,
                user_name: user.user_name 
            },
            process.env.ACCESS_SECRET,
            { expiresIn: '24h' }
        );
        
        res.json({
            data: {
                accessToken: token,
                user: {
                    user_id: user.user_id,
                    role: user.role,
                    user_name: user.user_name
                }
            }
        });
    }),

    /**
     * Get current user profile
     */
    getMe: asyncHandler(async (req, res) => {
        const user = await userService.getUserById(req.user.user_id);
        res.json({ data: user });
    })
};

export default userController;