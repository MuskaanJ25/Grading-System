import { Student_Acads } from '../classes.js';

/**
 * Student Service - Handles student academic operations
 */
export const studentService = {
    /**
     * Get student grades
     */
    async getGrades(user_id) {
        const grades = await Student_Acads.findAll({
            where: { user_id }
        });
        
        return grades;
    },

    /**
     * Assign grade to student
     */
    async assignGrade(user_id, course_id, grade) {
        const record = await Student_Acads.findOne({
            where: { user_id, course_id }
        });
        
        if (!record) {
            const error = new Error('Student registration not found for this course');
            error.statusCode = 404;
            throw error;
        }
        
        await record.update({ grade });
        
        return {
            user_id,
            course_id,
            grade
        };
    },

    /**
     * Rate course
     */
    async rateCourse(user_id, course_id, course_rating) {
        const record = await Student_Acads.findOne({
            where: { user_id, course_id }
        });
        
        if (!record) {
            const error = new Error('Student registration not found for this course');
            error.statusCode = 404;
            throw error;
        }
        
        await record.update({ course_rating });
        
        // Update average course rating
        await this._updateCourseRating(course_id);
        
        return {
            user_id,
            course_id,
            course_rating
        };
    },

    /**
     * Register student for course
     */
    async registerCourse(user_id, course_id) {
        // Check if already registered
        const existing = await Student_Acads.findOne({
            where: { user_id, course_id }
        });
        
        if (existing) {
            const error = new Error('Already registered for this course');
            error.statusCode = 409;
            throw error;
        }
        
        const record = await Student_Acads.create({
            user_id,
            course_id,
            grade: null,
            course_rating: null
        });
        
        return record;
    },

    /**
     * Unregister student from course
     */
    async unregisterCourse(user_id, course_id) {
        const record = await Student_Acads.findOne({
            where: { user_id, course_id }
        });
        
        if (!record) {
            const error = new Error('Course registration not found');
            error.statusCode = 404;
            throw error;
        }
        
        if (record.grade !== null) {
            const error = new Error('Cannot unregister from a graded course');
            error.statusCode = 400;
            throw error;
        }
        
        await record.destroy();
        
        // Update course rating after unregistration
        await this._updateCourseRating(course_id);
        
        return { user_id, course_id };
    },

    /**
     * Update course average rating (internal helper)
     */
    async _updateCourseRating(course_id) {
        const records = await Student_Acads.findAll({
            where: { 
                course_id,
                course_rating: { [require('sequelize').Op.ne]: null }
            }
        });
        
        if (records.length > 0) {
            const totalRating = records.reduce((sum, r) => sum + r.course_rating, 0);
            const avgRating = Math.round(totalRating / records.length);
            
            const { Courses } = await import('../classes.js');
            await Courses.update(
                { rating: avgRating },
                { where: { course_id } }
            );
        } else {
            const { Courses } = await import('../classes.js');
            await Courses.update(
                { rating: null },
                { where: { course_id } }
            );
        }
    }
};

export default studentService;