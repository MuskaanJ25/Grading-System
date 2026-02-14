import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../api/client';
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  TrendingUp,
  Award
} from 'lucide-react';
import { StatCard } from '../components/Card';
import { PageLoader } from '../components/LoadingSpinner';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalProfessors: 0,
    enrolledCourses: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [user?.role]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [coursesRes, studentsRes, profsRes] = await Promise.all([
        api.getCourses(),
        user?.role === 'Admin' ? api.getStudents() : Promise.resolve({ data: { data: [] } }),
        user?.role === 'Admin' ? api.getProfessors() : Promise.resolve({ data: { data: [] } }),
      ]);

      setStats({
        totalCourses: coursesRes.data.meta?.count || 0,
        totalStudents: studentsRes.data.meta?.count || 0,
        totalProfessors: profsRes.data.meta?.count || 0,
        enrolledCourses: 0, // Would load based on user role
      });

      // If student or professor, load their specific data
      if (user?.role === 'Student' || user?.role === 'Professor') {
        const gradesRes = await api.getGrades(user.user_id);
        setStats(prev => ({
          ...prev,
          enrolledCourses: gradesRes.data.meta?.count || 0,
        }));
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <PageLoader />;
  }

  const roleBasedCards = () => {
    const commonCards = [
      {
        title: 'Total Courses',
        value: stats.totalCourses,
        icon: BookOpen,
        color: 'blue',
      },
    ];

    if (user?.role === 'Admin') {
      return [
        ...commonCards,
        {
          title: 'Total Students',
          value: stats.totalStudents,
          icon: GraduationCap,
          color: 'green',
        },
        {
          title: 'Total Professors',
          value: stats.totalProfessors,
          icon: Users,
          color: 'purple',
        },
      ];
    }

    if (user?.role === 'Student') {
      return [
        ...commonCards,
        {
          title: 'Enrolled Courses',
          value: stats.enrolledCourses,
          icon: Award,
          color: 'green',
        },
      ];
    }

    if (user?.role === 'Professor') {
      return [
        ...commonCards,
        {
          title: 'Teaching Courses',
          value: stats.enrolledCourses,
          icon: TrendingUp,
          color: 'purple',
        },
      ];
    }

    return commonCards;
  };

  return (
    <div className="p-4 lg:p-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.user_name}!
        </h1>
        <p className="text-gray-600 mt-1">
          Here's what's happening with your courses today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {roleBasedCards().map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {user?.role === 'Admin' && (
              <>
                <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <GraduationCap className="w-6 h-6 text-primary-600 mb-2" />
                  <p className="font-medium text-gray-900">Add Student</p>
                  <p className="text-sm text-gray-500">Create new student account</p>
                </button>
                <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <Users className="w-6 h-6 text-primary-600 mb-2" />
                  <p className="font-medium text-gray-900">Add Professor</p>
                  <p className="text-sm text-gray-500">Create new professor account</p>
                </button>
                <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <BookOpen className="w-6 h-6 text-primary-600 mb-2" />
                  <p className="font-medium text-gray-900">Create Course</p>
                  <p className="text-sm text-gray-500">Add new course to catalog</p>
                </button>
              </>
            )}
            {user?.role === 'Student' && (
              <>
                <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <BookOpen className="w-6 h-6 text-primary-600 mb-2" />
                  <p className="font-medium text-gray-900">Browse Courses</p>
                  <p className="text-sm text-gray-500">View and enroll in courses</p>
                </button>
                <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <Award className="w-6 h-6 text-primary-600 mb-2" />
                  <p className="font-medium text-gray-900">View Grades</p>
                  <p className="text-sm text-gray-500">Check your academic performance</p>
                </button>
              </>
            )}
            {user?.role === 'Professor' && (
              <>
                <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <TrendingUp className="w-6 h-6 text-primary-600 mb-2" />
                  <p className="font-medium text-gray-900">Gradebook</p>
                  <p className="text-sm text-gray-500">Manage student grades</p>
                </button>
                <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <BookOpen className="w-6 h-6 text-primary-600 mb-2" />
                  <p className="font-medium text-gray-900">My Courses</p>
                  <p className="text-sm text-gray-500">View teaching assignments</p>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}