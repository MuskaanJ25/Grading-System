import { courseService } from '../services/course.service.js';
import { asyncHandler } from '../middleware/errorHandler.js';

/**
 * Course Controller - Handles HTTP requests for course operations
 */
export const courseController = {
    /**
     * Get all courses
     */
    getAllCourses: asyncHandler(async (req, res) => {
        const courses = await courseService.getAllCourses();
        res.json({
            data: courses,
            meta: { count: courses.length }
        });
    }),

    /**
     * Get course by ID
     */
    getCourseById: asyncHandler(async (req, res) => {
        const course = await courseService.getCourseById(req.params.course_id);
        res.json({ data: course });
    }),

    /**
     * Get course rating
     */
    getCourseRating: asyncHandler(async (req, res) => {
        const rating = await courseService.getCourseRating(req.params.course_id);
        res.json({ data: rating });
    }),

    /**
     * Create new course (Admin only)
     */
    createCourse: asyncHandler(async (req, res) => {
        const course = await courseService.createCourse(req.body);
        res.status(201).json({
            data: course,
            message: 'Course created successfully'
        });
    }),

    /**
     * Remove course (Admin only)
     */
    removeCourse: asyncHandler(async (req, res) => {
        await courseService.removeCourse(req.params.course_id);
        res.json({
            message: 'Course removed successfully'
        });
    })
};

export default courseController;