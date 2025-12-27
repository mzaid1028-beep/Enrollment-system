import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { COURSES, MOCK_STUDENTS } from "@/lib/data";
import { CourseCard } from "@/components/course-card";
import { ScheduleView } from "@/components/schedule-view";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search, Users, BookOpen, BarChart3, Calendar, Clock } from "lucide-react";
import { useRegistrationStore, useTeacherStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  if (!user) {
    setLocation("/");
    return null;
  }

  if (user.role === 'student') {
    return <StudentDashboard />;
  } else {
    return <TeacherDashboardView />;
  }
}

function StudentDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const { getTotalCredits, getRegisteredCourses } = useRegistrationStore();
  const totalCredits = getTotalCredits();
  const registeredCount = getRegisteredCourses().length;

  const filteredCourses = COURSES.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.dept.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row gap-6 md:items-end justify-between">
           <div>
              <h1 className="text-3xl font-display font-bold text-foreground">Student Dashboard</h1>
              <p className="text-muted-foreground mt-1">Manage your course schedule and academic plan.</p>
           </div>
           
           <div className="flex gap-4">
              <div className="bg-card border rounded-xl p-4 min-w-[140px] shadow-sm">
                 <div className="text-sm text-muted-foreground font-medium">Credits</div>
                 <div className={`text-2xl font-bold ${totalCredits > 18 ? 'text-destructive' : 'text-primary'}`}>
                    {totalCredits} <span className="text-sm font-normal text-muted-foreground">/ 18</span>
                 </div>
              </div>
              <div className="bg-card border rounded-xl p-4 min-w-[140px] shadow-sm">
                 <div className="text-sm text-muted-foreground font-medium">Courses</div>
                 <div className="text-2xl font-bold text-foreground">{registeredCount}</div>
              </div>
           </div>
        </div>

        <Tabs defaultValue="browse" className="w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <TabsList className="grid w-full sm:w-auto grid-cols-2">
              <TabsTrigger value="browse">Browse Courses</TabsTrigger>
              <TabsTrigger value="schedule">My Schedule</TabsTrigger>
            </TabsList>
            
            <div className="relative w-full sm:w-72">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
               <Input 
                 placeholder="Search courses, codes, depts..." 
                 className="pl-9 bg-background"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 data-testid="input-search-courses"
               />
            </div>
          </div>

          <TabsContent value="browse" className="space-y-6">
             {filteredCourses.length === 0 ? (
               <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed">
                  <p className="text-muted-foreground">No courses found matching your search.</p>
                  <Button variant="link" onClick={() => setSearchTerm("")} data-testid="button-clear-search">Clear Search</Button>
               </div>
             ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredCourses.map(course => (
                    <CourseCard key={course.code} course={course} />
                  ))}
               </div>
             )}
          </TabsContent>

          <TabsContent value="schedule">
            <div className="grid lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2">
                  <div className="bg-card border rounded-xl p-1 shadow-sm overflow-hidden">
                    <div className="p-4 border-b bg-muted/20">
                      <h3 className="font-semibold flex items-center gap-2">
                        Weekly Timetable
                      </h3>
                    </div>
                    <div className="p-4">
                      <ScheduleView />
                    </div>
                  </div>
               </div>

               <div className="space-y-6">
                  <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
                    <div className="p-4 border-b bg-muted/20">
                       <h3 className="font-semibold">Registered Courses</h3>
                    </div>
                    <div className="divide-y max-h-[500px] overflow-y-auto">
                       {registeredCount === 0 ? (
                         <div className="p-8 text-center text-sm text-muted-foreground">
                            No courses registered yet.
                         </div>
                       ) : (
                         getRegisteredCourses().map(course => (
                           <div key={course.code} className="p-4 flex justify-between items-center group hover:bg-muted/50 transition-colors">
                              <div>
                                 <div className="font-medium text-sm">{course.code}</div>
                                 <div className="text-xs text-muted-foreground">{course.title}</div>
                              </div>
                              <div className="text-right text-xs">
                                 <div>{course.days}</div>
                                 <div className="text-muted-foreground">{course.time_start}</div>
                              </div>
                           </div>
                         ))
                       )}
                    </div>
                  </div>
               </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

function TeacherDashboardView() {
  const { getTaughtCourses, addCourse, removeCourse } = useTeacherStore();
  const { toast } = useToast();
  const [grades, setGrades] = useState<Record<string, Record<string, number>>>({});
  const [attendance, setAttendance] = useState<Record<string, Record<string, boolean>>>({});

  const taughtCourses = getTaughtCourses();
  const availableCourses = COURSES.filter(c => !taughtCourses.find(tc => tc.code === c.code));

  const handleAddCourse = (courseCode: string) => {
    if (addCourse(courseCode)) {
      toast({ title: "Success", description: "Course added to your teaching schedule" });
    }
  };

  const handleRemoveCourse = (courseCode: string) => {
    removeCourse(courseCode);
    toast({ title: "Course removed", description: "Course has been dropped from your schedule" });
  };

  const handleGradeChange = (courseCode: string, studentId: string, score: number) => {
    setGrades(prev => ({
      ...prev,
      [courseCode]: {
        ...prev[courseCode],
        [studentId]: score
      }
    }));
  };

  const handleAttendanceToggle = (courseCode: string, studentId: string) => {
    setAttendance(prev => ({
      ...prev,
      [courseCode]: {
        ...prev[courseCode],
        [studentId]: !prev[courseCode]?.[studentId]
      }
    }));
  };

  const getGradeLabel = (score: number): string => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Teacher Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage courses, grades, and student records.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center">
                <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold">{taughtCourses.length}</div>
                <div className="text-xs text-muted-foreground">Courses Teaching</div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center">
                <Users className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">{MOCK_STUDENTS.length}</div>
                <div className="text-xs text-muted-foreground">Total Students</div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center">
                <BarChart3 className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">89%</div>
                <div className="text-xs text-muted-foreground">Avg Attendance</div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center">
                <Calendar className="h-8 w-8 text-amber-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">Spring</div>
                <div className="text-xs text-muted-foreground">Current Semester</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="courses" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="courses">My Courses</TabsTrigger>
            <TabsTrigger value="grades">Grades</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="fees">Fee Management</TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">My Teaching Schedule</CardTitle>
                  <CardDescription>Courses you are currently teaching</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {taughtCourses.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-6 text-center">No courses assigned yet. Add one below.</p>
                  ) : (
                    <div className="space-y-3">
                      {taughtCourses.map(course => (
                        <div key={course.code} className="border rounded-lg p-4 bg-muted/20">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <Badge className="mb-2">{course.code}</Badge>
                              <h4 className="font-semibold">{course.title}</h4>
                            </div>
                            <Button 
                              variant="destructive" 
                              size="sm"
                              onClick={() => handleRemoveCourse(course.code)}
                              data-testid={`button-remove-${course.code}`}
                            >
                              Remove
                            </Button>
                          </div>
                          <div className="text-sm text-muted-foreground space-y-1">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              {course.days}
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              {course.time_start} - {course.time_end}
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              {course.seats_taken} / {course.seats_total} Students
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Add Course to Schedule</CardTitle>
                  <CardDescription>Select courses to teach this semester</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {availableCourses.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-6 text-center">All courses assigned</p>
                  ) : (
                    availableCourses.map(course => (
                      <div key={course.code} className="flex justify-between items-center p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div>
                          <div className="font-semibold text-sm">{course.code}</div>
                          <div className="text-xs text-muted-foreground">{course.title}</div>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleAddCourse(course.code)}
                          data-testid={`button-add-${course.code}`}
                        >
                          Add
                        </Button>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="grades" className="space-y-4">
            {taughtCourses.length === 0 ? (
              <Card className="shadow-sm">
                <CardContent className="pt-12 pb-12 text-center">
                  <p className="text-muted-foreground">Add courses first to manage grades</p>
                </CardContent>
              </Card>
            ) : (
              taughtCourses.map(course => (
                <Card key={course.code} className="shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">{course.code} - {course.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Student</TableHead>
                          <TableHead>Score</TableHead>
                          <TableHead>Grade</TableHead>
                          <TableHead>Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {MOCK_STUDENTS.map(student => (
                          <TableRow key={student.studentId}>
                            <TableCell>
                              <div>
                                <div className="font-medium text-sm">{student.name}</div>
                                <div className="text-xs text-muted-foreground">{student.studentId}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Input 
                                type="number" 
                                min="0" 
                                max="100" 
                                className="w-20"
                                defaultValue={grades[course.code]?.[student.studentId] || 0}
                                onChange={(e) => handleGradeChange(course.code, student.studentId, Number(e.target.value))}
                                data-testid={`input-grade-${course.code}-${student.studentId}`}
                              />
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {getGradeLabel(grades[course.code]?.[student.studentId] || 0)}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Button variant="ghost" size="sm" data-testid={`button-save-grade-${student.studentId}`}>
                                Save
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="attendance" className="space-y-4">
            {taughtCourses.length === 0 ? (
              <Card className="shadow-sm">
                <CardContent className="pt-12 pb-12 text-center">
                  <p className="text-muted-foreground">Add courses first to track attendance</p>
                </CardContent>
              </Card>
            ) : (
              taughtCourses.map(course => (
                <Card key={course.code} className="shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">{course.code} - {course.title}</CardTitle>
                    <CardDescription>Mark student attendance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Student</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {MOCK_STUDENTS.map(student => {
                          const isPresent = attendance[course.code]?.[student.studentId] ?? true;
                          return (
                            <TableRow key={student.studentId}>
                              <TableCell>
                                <div>
                                  <div className="font-medium text-sm">{student.name}</div>
                                  <div className="text-xs text-muted-foreground">{student.studentId}</div>
                                </div>
                              </TableCell>
                              <TableCell>
                                {isPresent ? (
                                  <Badge className="bg-green-500/20 text-green-700 border-green-200 flex w-fit gap-1">
                                    ✓ Present
                                  </Badge>
                                ) : (
                                  <Badge variant="destructive" className="flex w-fit gap-1">
                                    ✗ Absent
                                  </Badge>
                                )}
                              </TableCell>
                              <TableCell>
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleAttendanceToggle(course.code, student.studentId)}
                                  data-testid={`button-toggle-attendance-${student.studentId}`}
                                >
                                  Toggle
                                </Button>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="fees" className="space-y-4">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Student Fee Records</CardTitle>
                <CardDescription>View and manage student fee payments</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {MOCK_STUDENTS.map(student => (
                      <TableRow key={student.studentId}>
                        <TableCell>
                          <div className="font-medium text-sm">{student.name}</div>
                        </TableCell>
                        <TableCell>$5,000</TableCell>
                        <TableCell>2025-01-15</TableCell>
                        <TableCell>
                          {Math.random() > 0.5 ? (
                            <Badge className="bg-green-500/20 text-green-700 border-green-200">Paid</Badge>
                          ) : (
                            <Badge variant="destructive">Pending</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
