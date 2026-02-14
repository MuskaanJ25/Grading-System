import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../api/client';
import { 
  BookOpen, 
  Plus, 
  Search, 
  Star,
  Trash2,
  Edit
} from 'lucide-react';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { PageLoader } from '../components/LoadingSpinner';
import Toast from '../components/Toast';

export default function Courses() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    course_id: '',
    user_id: user?.role === 'Professor' ? user.user_id : '',
    rating: null,
  });

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const response = await api.getCourses();
      setCourses(response.data.data || []);
    } catch (error) {
      console.error('Failed to load courses:', error);
      setToast({ message: 'Failed to load courses', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      await api.createCourse(formData);
      setToast({ message: 'Course created successfully', type: 'success' });
      setShowModal(false);
      setFormData({ course_id: '', user_id: user?.user_id || '', rating: null });
      loadCourses();
    } catch (error) {
      setToast({ 
        message: error.response?.data?.error?.message || 'Failed to create course',
        type: 'error'
      });
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (!confirm('Are you sure you want to delete this course?')) return;
    
    try {
      await api.deleteCourse(courseId);
      setToast({ message: 'Course deleted successfully', type: 'success' });
      loadCourses();
    } catch (error) {
      setToast({ message: 'Failed to delete course', type: 'error' });
    }
  };

  const filteredCourses = courses.filter(course => 
    course.course_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="p-4 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Courses</h1>
          <p className="text-gray-600 mt-1">
            {user?.role === 'Admin' 
              ? 'Manage all courses in the system'
              : user?.role === 'Professor'
              ? 'View and manage your courses'
              : 'View and enroll in courses'}
          </p>
        </div>
        
        {user?.role === 'Admin' && (
          <button
            onClick={() => setShowModal(true)}
            className="btn btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Course
          </button>
        )}
      </div>

      {/* Search */}
      <Card className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>
      </Card>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div key={course.course_id} className="card hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{course.course_id}</h3>
                    <p className="text-sm text-gray-500">Course ID: {course.user_id}</p>
                  </div>
                </div>
                {course.rating && (
                  <div className="flex items-center gap-1 text-yellow-600">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-medium">{course.rating}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {(user?.role === 'Admin') && (
                  <button
                    onClick={() => handleDeleteCourse(course.course_id)}
                    className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredCourses.length === 0 && (
          <div className="col-span-full card p-12 text-center">
            <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm ? 'No courses found' : 'No courses available'}
            </h3>
            <p className="text-gray-500">
              {searchTerm 
                ? 'Try adjusting your search terms'
                : 'Get started by creating your first course'}
            </p>
          </div>
        )}
      </div>

      {/* Create Course Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Create New Course"
      >
        <form onSubmit={handleCreateCourse} className="space-y-4">
          <div className="input-group">
            <label htmlFor="course_id">Course ID</label>
            <input
              id="course_id"
              type="text"
              value={formData.course_id}
              onChange={(e) => setFormData({ ...formData, course_id: e.target.value })}
              className="input"
              placeholder="e.g., CS101"
              required
              pattern="[A-Z]+\d{3,4}"
              title="Course ID must be uppercase letters followed by 3-4 digits"
            />
          </div>

          <div className="input-group">
            <label htmlFor="user_id">Professor User ID</label>
            <input
              id="user_id"
              type="number"
              value={formData.user_id}
              onChange={(e) => setFormData({ ...formData, user_id: parseInt(e.target.value) || '' })}
              className="input"
              placeholder="Enter professor's user ID"
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create Course
            </button>
          </div>
        </form>
      </Modal>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}