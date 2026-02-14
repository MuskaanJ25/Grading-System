import { Courses } from '../classes.js';

/**
 * Course Service - Handles course-related database operations
 */
export const courseService = {
    /**
     * Get all courses
     */
    async getAllCourses() {
        return await Courses.findAll();
    },

    /**
     * Get course by ID
     */
    async getCourseById(course_id) {
        const course = await Courses.findOne({
            where: { course_id }
        });
        
        if (!course) {
            const error = new Error('Course not found');
            error.statusCode = 404;
            throw error;
        }
        
        return course;
    },

    /**
     * Get course rating
     */
    async getCourseRating(course_id) {
        const course = await Courses.findOne({
            where: { course_id }
        });
        
        if (!course) {
            const error = new Error('Course not found');
            error.statusCode = 404;
            throw error;
        }
        
        return {
            course_id: course.course_id,
            rating: course.rating,
            user_id: course.user_id
        };
    },

    /**
     * Create new course
     */
    async createCourse(courseData) {
        const { course_id, user_id, rating } = courseData;
        
        // Check if course already exists
        const existing = await Courses.findOne({
            where: { course_id }
        });
        
        if (existing) {
            const error = new Error('Course already exists');
            error.statusCode = 409;
            throw error;
        }
        
        const course = await Courses.create({
            course_id,
            user_id,
            rating: rating || null
        });
        
        return course;
    },

    /**
     * Remove course
     */
    async removeCourse(course_id) {
        const course = await Courses.findOne({
            where: { course_id }
        });
        
        if (!course) {
            const error = new Error('Course not found');
            error.statusCode = 404;
            throw error;
        }
        
        await course.destroy();
    }
};

export default courseService;