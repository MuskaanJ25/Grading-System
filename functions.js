/**
 * @deprecated This file is replaced by the modular controller/service structure.
 * Please use controllers in the controllers/ directory instead.
 * 
 * Legacy functions are exported for backward compatibility only.
 */

import jwt from 'jsonwebtoken';
import { userService } from './services/user.service.js';
import { courseService } from './services/course.service.js';
import { studentService } from './services/student.service.js';

// Legacy function exports for backward compatibility
export const getAllStudents = async (req, res) => {
    try {
        const students = await userService.getAllStudents();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllProfs = async (req, res) => {
    try {
        const profs = await userService.getAllProfs();
        res.status(200).json(profs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllAdmins = async (req, res) => {
    try {
        const admins = await userService.getAllAdmins();
        res.status(200).json(admins);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllCourses = async (req, res) => {
    try {
        const courses = await courseService.getAllCourses();
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getUserById = async (req, res) => {
    try {
        const user = await userService.getUserById(parseInt(req.params.user_id));
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getCourseById = async (req, res) => {
    try {
        const course = await courseService.getCourseById(req.params.course_id);
        res.status(200).json(course);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createNewUser = async (req, res) => {
    try {
        const user = await userService.createUser(req.body);
        res.status(200).json({ message: "User Created" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createNewCourse = async (req, res) => {
    try {
        const course = await courseService.createCourse(req.body);
        res.status(200).json({ message: "Course Added" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const authenticateUser = async (req, res) => {
    try {
        const user = await userService.authenticateUser(req.body.user_id, req.body.pswd);
        const accessToken = jwt.sign(
            { user_id: user.user_id, role: user.role },
            process.env.ACCESS_SECRET
        );
        res.status(200).json({ accessToken });
    } catch (error) {
        res.status(200).json(error.message.includes('password') ? "wrong password!" : error.message);
    }
};

export const removeUser = async (req, res) => {
    try {
        await userService.removeUser(parseInt(req.params.user_id));
        res.status(200).json({ message: "User Removed!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const removeCourse = async (req, res) => {
    try {
        await courseService.removeCourse(req.params.course_id);
        res.status(200).json({ message: "Course Removed" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getGrade = async (req, res) => {
    try {
        const grades = await studentService.getGrades(parseInt(req.params.user_id));
        res.status(200).json(grades);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getCourseRating = async (req, res) => {
    try {
        const rating = await courseService.getCourseRating(req.params.course_id);
        res.status(200).json(rating);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const assignGrade = async (req, res) => {
    try {
        await studentService.assignGrade(req.body.user_id, req.body.course_id, req.body.grade);
        res.status(200).json({ message: "Course Graded!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const rateCourse = async (req, res) => {
    try {
        await studentService.rateCourse(req.body.user_id, req.body.course_id, req.body.course_rating);
        res.status(200).json({ message: "Course Rated!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const registerForCourse = async (req, res) => {
    try {
        await studentService.registerCourse(req.body.user_id, req.body.course_id);
        res.status(200).json({ message: "Course Registered" });
    } catch (error) {
        res.status(200).json({ message: error.message });
    }
};

export const unregisterCourse = async (req, res) => {
    try {
        await studentService.unregisterCourse(req.body.user_id, req.body.course_id);
        res.status(200).json({ message: "Course Unregistered!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Legacy auth middleware
export const auth_token = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ message: "No token!!" });
    }
    
    jwt.verify(token, process.env.ACCESS_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "invalid token!!" });
        }
        req.user = user;
        next();
    });
};

export default auth_token;