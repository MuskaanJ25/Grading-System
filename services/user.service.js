import { Users, Student_Acads } from '../classes.js';

/**
 * User Service - Handles user-related database operations
 */
export const userService = {
    /**
     * Get all students
     */
    async getAllStudents() {
        return await Users.findAll({
            where: { role: 'Student' },
            attributes: { exclude: ['pswd'] }
        });
    },

    /**
     * Get all professors
     */
    async getAllProfs() {
        return await Users.findAll({
            where: { role: 'Professor' },
            attributes: { exclude: ['pswd'] }
        });
    },

    /**
     * Get all admins
     */
    async getAllAdmins() {
        return await Users.findAll({
            where: { role: 'Admin' },
            attributes: { exclude: ['pswd'] }
        });
    },

    /**
     * Get user by ID
     */
    async getUserById(user_id) {
        const user = await Users.findOne({
            where: { user_id }
        });
        
        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }
        
        const userData = user.toJSON();
        delete userData.pswd;
        return userData;
    },

    /**
     * Create new user
     */
    async createUser(userData) {
        const { role, user_name, pswd } = userData;
        
        const user = await Users.create({
            role,
            user_name,
            pswd,
            user_id: null
        });
        
        const result = user.toJSON();
        delete result.pswd;
        return result;
    },

    /**
     * Remove user
     */
    async removeUser(user_id) {
        const user = await Users.findOne({
            where: { user_id }
        });
        
        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }
        
        // Remove student academic records if user is a student
        if (user.role === 'Student') {
            await Student_Acads.destroy({
                where: { user_id }
            });
        }
        
        await user.destroy();
    },

    /**
     * Authenticate user
     */
    async authenticateUser(user_id, password) {
        const user = await Users.findOne({
            where: { user_id }
        });
        
        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 401;
            throw error;
        }
        
        if (user.pswd !== password) {
            const error = new Error('Invalid password');
            error.statusCode = 401;
            throw error;
        }
        
        return {
            user_id: user.user_id,
            role: user.role,
            user_name: user.user_name
        };
    },

    /**
     * Get user by ID with password (for authentication)
     */
    async getUserWithPassword(user_id) {
        return await Users.findOne({
            where: { user_id }
        });
    }
};

export default userService;