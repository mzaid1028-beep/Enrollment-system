import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { 
  LogOut, 
  GraduationCap, 
  User,
  BookOpen,
  DollarSign,
  BarChart3,
  Calendar,
  Settings,
  FileText,
  Receipt,
  Clock,
  Bell,
  Library
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [location, setLocation] = useLocation();

  if (!user) return <>{children}</>;

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const isStudent = user.role === 'student';
  const isTeacher = user.role === 'teacher';
  const isAdmin = user.role === 'admin';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 font-sans text-foreground relative overflow-hidden">
      {/* Futuristic Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -ml-48 -mt-48 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -mr-48 -mb-48 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <header className="sticky top-0 z-40 w-full border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <button onClick={() => setLocation("/dashboard")} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-blue-600 text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight">UniPortal</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="hidden text-sm text-muted-foreground md:block font-medium">
              {isStudent && '👤 Student'}
              {isTeacher && '👨‍🏫 Teacher'}
              {isAdmin && '⚙️ Administrator'}
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.fullName}`} />
                    <AvatarFallback>{user.username.substring(0,2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.fullName}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.role === 'teacher' ? 'Teacher' : user.role === 'admin' ? 'Administrator' : 'Student'} • {user.id}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                
                {isStudent && (
                  <>
                    <DropdownMenuItem onClick={() => setLocation("/dashboard")}>
                      <BookOpen className="mr-2 h-4 w-4" />
                      <span>Courses</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLocation("/fees")}>
                      <DollarSign className="mr-2 h-4 w-4" />
                      <span>Fees & Payments</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLocation("/grades")}>
                      <BarChart3 className="mr-2 h-4 w-4" />
                      <span>Grades</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLocation("/attendance")}>
                      <Calendar className="mr-2 h-4 w-4" />
                      <span>Attendance</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setLocation("/admit-card")}>
                      <FileText className="mr-2 h-4 w-4" />
                      <span>Exam Admit Cards</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLocation("/fee-voucher")}>
                      <Receipt className="mr-2 h-4 w-4" />
                      <span>Fee Vouchers</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setLocation("/timetable")}>
                      <Clock className="mr-2 h-4 w-4" />
                      <span>Class Timetable</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLocation("/notifications")}>
                      <Bell className="mr-2 h-4 w-4" />
                      <span>Notifications</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLocation("/resources")}>
                      <Library className="mr-2 h-4 w-4" />
                      <span>Course Resources</span>
                    </DropdownMenuItem>
                  </>
                )}

                {isTeacher && (
                  <>
                    <DropdownMenuItem onClick={() => setLocation("/dashboard")}>
                      <BookOpen className="mr-2 h-4 w-4" />
                      <span>My Courses</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLocation("/dashboard")} disabled>
                      <BarChart3 className="mr-2 h-4 w-4" />
                      <span>Analytics</span>
                    </DropdownMenuItem>
                  </>
                )}

                {isAdmin && (
                  <>
                    <DropdownMenuItem onClick={() => setLocation("/dashboard")}>
                      <Users className="mr-2 h-4 w-4" />
                      <span>Students</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLocation("/dashboard")}>
                      <DollarSign className="mr-2 h-4 w-4" />
                      <span>Fee Management</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLocation("/dashboard")}>
                      <BarChart3 className="mr-2 h-4 w-4" />
                      <span>Reports</span>
                    </DropdownMenuItem>
                  </>
                )}

                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="container mx-auto py-8 px-4 sm:px-6">
        {children}
      </main>
    </div>
  );
}

const Users = BookOpen; // Placeholder
