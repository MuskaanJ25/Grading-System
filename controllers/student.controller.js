import { studentService } from '../services/student.service.js';
import { asyncHandler } from '../middleware/errorHandler.js';

/**
 * Student Controller - Handles HTTP requests for student operations
 */
export const studentController = {
    /**
     * Get student grades
     * - Admin can view any student's grades
     * - Professor can view any student's grades
     * - Student can only view their own grades
     */
    getGrade: asyncHandler(async (req, res) => {
        const requestedUserId = parseInt(req.params.user_id);
        const requestingUserId = req.user.user_id;
        const requestingUserRole = req.user.role;
        
        // Check authorization
        if (requestingUserRole !== 'Admin' && 
            requestingUserRole !== 'Professor' && 
            requestingUserId !== requestedUserId) {
            return res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'You can only view your own grades'
                }
            });
        }
        
        const grades = await studentService.getGrades(requestedUserId);
        res.json({
            data: grades,
            meta: { count: grades.length }
        });
    }),

    /**
     * Assign grade to student (Professor only)
     */
    assignGrade: asyncHandler(async (req, res) => {
        const { user_id, course_id, grade } = req.body;
        
        const result = await studentService.assignGrade(user_id, course_id, grade);
        res.json({
            data: result,
            message: 'Grade assigned successfully'
        });
    }),

    /**
     * Rate course (Student only)
     */
    rateCourse: asyncHandler(async (req, res) => {
        const { user_id, course_id, course_rating } = req.body;
        const requestingUserId = req.user.user_id;
        
        // Students can only rate courses they're enrolled in
        if (requestingUserId !== user_id) {
            return res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'You can only rate courses for yourself'
                }
            });
        }
        
        const result = await studentService.rateCourse(user_id, course_id, course_rating);
        res.json({
            data: result,
            message: 'Course rated successfully'
        });
    }),

    /**
     * Register for course (Student only)
     */
    registerForCourse: asyncHandler(async (req, res) => {
        const { user_id, course_id } = req.body;
        const requestingUserId = req.user.user_id;
        
        // Students can only register themselves
        if (requestingUserId !== user_id) {
            return res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'You can only register yourself for courses'
                }
            });
        }
        
        const result = await studentService.registerCourse(user_id, course_id);
        res.status(201).json({
            data: result,
            message: 'Successfully registered for course'
        });
    }),

    /**
     * Unregister from course
     * - Students can unregister themselves (if not graded)
     * - Admin can unregister any student
     */
    unregisterCourse: asyncHandler(async (req, res) => {
        const { user_id, course_id } = req.body;
        const requestingUserId = req.user.user_id;
        const requestingUserRole = req.user.role;
        
        // Check authorization
        if (requestingUserRole !== 'Admin' && requestingUserId !== user_id) {
            return res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'You can only unregister yourself from courses'
                }
            });
        }
        
        const result = await studentService.unregisterCourse(user_id, course_id);
        res.json({
            data: result,
            message: 'Successfully unregistered from course'
        });
    })
};

export default studentController;