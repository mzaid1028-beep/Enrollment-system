import { useState } from "react";
import { Layout } from "@/components/layout";
import { COURSES, MOCK_STUDENTS } from "@/lib/data";
import { useTeacherStore } from "@/lib/store";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Users, BookOpen, BarChart3, CheckCircle2, XCircle, Calendar, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";

export default function TeacherDashboard() {
  const { getTaughtCourses, addCourse, removeCourse } = useTeacherStore();
  const { toast } = useToast();
  const [grades, setGrades] = useState<Record<string, Record<string, number>>>({});
  const [attendance, setAttendance] = useState<Record<string, Record<string, boolean>>>({});
  const [fees, setFees] = useState<Record<string, { amount: number; status: string }>>({});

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
                                    <CheckCircle2 className="h-3 w-3" />
                                    Present
                                  </Badge>
                                ) : (
                                  <Badge variant="destructive" className="flex w-fit gap-1">
                                    <XCircle className="h-3 w-3" />
                                    Absent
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
