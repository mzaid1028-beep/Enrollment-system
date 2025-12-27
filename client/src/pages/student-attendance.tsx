import { Layout } from "@/components/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { COURSES, MOCK_ATTENDANCE } from "@/lib/data";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle } from "lucide-react";

export default function StudentAttendance() {
  const studentId = 'S001';
  const studentAttendance = MOCK_ATTENDANCE.filter(a => a.studentId === studentId);
  
  // Group by course
  const attendanceByCourse = COURSES.reduce((acc, course) => {
    const courseAttendance = studentAttendance.filter(a => a.courseCode === course.code);
    if (courseAttendance.length > 0) {
      const presentDays = courseAttendance.filter(a => a.present).length;
      const percentage = Math.round((presentDays / courseAttendance.length) * 100);
      acc.push({
        course,
        total: courseAttendance.length,
        present: presentDays,
        absent: courseAttendance.length - presentDays,
        percentage
      });
    }
    return acc;
  }, [] as any[]);

  const overallAttendance = studentAttendance.length > 0
    ? Math.round((studentAttendance.filter(a => a.present).length / studentAttendance.length) * 100)
    : 0;

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Attendance Records</h1>
          <p className="text-muted-foreground mt-1">Track your class attendance and participation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-2">Overall Attendance</div>
                <div className="text-4xl font-bold text-primary">{overallAttendance}%</div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-2">Classes Present</div>
                <div className="text-4xl font-bold text-green-600">
                  {studentAttendance.filter(a => a.present).length}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-2">Classes Missed</div>
                <div className="text-4xl font-bold text-red-600">
                  {studentAttendance.filter(a => !a.present).length}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-2">Status</div>
                <Badge variant={overallAttendance >= 80 ? 'default' : 'destructive'}>
                  {overallAttendance >= 80 ? '✓ Good' : '⚠ At Risk'}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Attendance by Course</CardTitle>
            <CardDescription>Your attendance record for each registered course</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {attendanceByCourse.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No attendance records yet
              </div>
            ) : (
              attendanceByCourse.map((item) => (
                <div key={item.course.code} className="space-y-3 pb-6 border-b last:border-b-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold">{item.course.code} - {item.course.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {item.present} / {item.total} classes attended
                      </p>
                    </div>
                    <Badge variant={item.percentage >= 80 ? 'default' : 'destructive'}>
                      {item.percentage}%
                    </Badge>
                  </div>
                  <Progress value={item.percentage} className="h-2" data-testid={`progress-attendance-${item.course.code}`} />
                  <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>{item.present} Present</span>
                    </div>
                    <div className="flex items-center gap-1 text-red-600">
                      <XCircle className="h-4 w-4" />
                      <span>{item.absent} Absent</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Attendance Details</CardTitle>
            <CardDescription>Day-by-day attendance records</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentAttendance.map((record, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{record.date}</TableCell>
                    <TableCell className="font-medium">{record.courseCode}</TableCell>
                    <TableCell>
                      {record.present ? (
                        <Badge className="bg-green-500/20 text-green-700 border-green-200 flex w-fit gap-1">
                          <CheckCircle className="h-3 w-3" />
                          Present
                        </Badge>
                      ) : (
                        <Badge variant="destructive" className="flex w-fit gap-1">
                          <XCircle className="h-3 w-3" />
                          Absent
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
