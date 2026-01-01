import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth";
import AuthPage from "@/pages/auth-page";
import Dashboard from "@/pages/dashboard";
import StudentFees from "@/pages/student-fees";
import StudentGrades from "@/pages/student-grades";
import StudentAttendance from "@/pages/student-attendance";
import AdmitCard from "@/pages/admit-card";
import FeeVoucher from "@/pages/fee-voucher";
import StudentTimetable from "@/pages/student-timetable";
import StudentNotifications from "@/pages/student-notifications";
import StudentResources from "@/pages/student-resources";
import StudentID from "@/pages/student-id";
import NotFound from "@/pages/not-found";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <AuthPage />;
  }
  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={AuthPage} />
      <Route path="/dashboard" component={() => <ProtectedRoute component={Dashboard} />} />
      <Route path="/fees" component={() => <ProtectedRoute component={StudentFees} />} />
      <Route path="/grades" component={() => <ProtectedRoute component={StudentGrades} />} />
      <Route path="/attendance" component={() => <ProtectedRoute component={StudentAttendance} />} />
      <Route path="/admit-card" component={() => <ProtectedRoute component={AdmitCard} />} />
      <Route path="/fee-voucher" component={() => <ProtectedRoute component={FeeVoucher} />} />
      <Route path="/timetable" component={() => <ProtectedRoute component={StudentTimetable} />} />
      <Route path="/notifications" component={() => <ProtectedRoute component={StudentNotifications} />} />
      <Route path="/resources" component={() => <ProtectedRoute component={StudentResources} />} />
      <Route path="/id-card" component={() => <ProtectedRoute component={StudentID} />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
