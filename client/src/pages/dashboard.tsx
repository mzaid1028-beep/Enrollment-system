import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { lazy, Suspense } from "react";

const StudentDashboard = lazy(() => import("./student-dashboard"));
const TeacherDashboardView = lazy(() => import("./teacher-dashboard-view"));
const AdminDashboard = lazy(() => import("./admin-dashboard"));

export default function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  if (!user) {
    setLocation("/");
    return null;
  }

  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      {user.role === 'student' && <StudentDashboard />}
      {user.role === 'teacher' && <TeacherDashboardView />}
      {user.role === 'admin' && <AdminDashboard />}
    </Suspense>
  );
}
