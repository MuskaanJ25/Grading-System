import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../api/client';
import { GraduationCap, Star } from 'lucide-react';
import { PageLoader } from '../components/LoadingSpinner';
import Toast from '../components/Toast';

export default function Students() {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const response = await api.getStudents();
      setStudents(response.data.data || []);
    } catch (error) {
      console.error('Failed to load students:', error);
      setToast({ message: 'Failed to load students', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const getGradeBadgeClass = (grade) => {
    const classes = {
      'A': 'badge-grade-a',
      'B': 'badge-grade-b',
      'C': 'badge-grade-c',
      'D': 'badge-grade-d',
      'F': 'badge-grade-f',
      'I': 'badge-grade-i',
    };
    return classes[grade] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="p-4 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Students</h1>
        <p className="text-gray-600 mt-1">
          {user?.role === 'Admin' 
            ? 'Manage all students in the system'
            : 'View student information and grades'}
        </p>
      </div>

      {/* Students Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.user_id}>
                  <td className="font-medium">{student.user_id}</td>
                  <td>{student.user_name}</td>
                  <td>
                    <span className="badge badge-student">
                      {student.role}
                    </span>
                  </td>
                  <td>
                    <button className="text-primary-600 hover:text-primary-800 font-medium text-sm">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-12">
                    <GraduationCap className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No students found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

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