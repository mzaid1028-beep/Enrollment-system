import { Layout } from "@/components/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_GRADES } from "@/lib/data";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function StudentGrades() {
  const studentId = 'S001';
  const studentGrades = MOCK_GRADES.filter(g => g.studentId === studentId);
  const gpa = studentGrades.length > 0 
    ? (studentGrades.reduce((sum, g) => sum + g.score, 0) / studentGrades.length).toFixed(2)
    : '0.00';

  const getGradeColor = (grade: string) => {
    if (grade === 'A' || grade === 'A+') return 'bg-green-500/20 text-green-700 border-green-200';
    if (grade === 'B' || grade === 'B+') return 'bg-blue-500/20 text-blue-700 border-blue-200';
    if (grade === 'C' || grade === 'C+') return 'bg-yellow-500/20 text-yellow-700 border-yellow-200';
    return 'bg-red-500/20 text-red-700 border-red-200';
  };

  const chartData = studentGrades.map(g => ({
    course: g.courseCode,
    score: g.score
  }));

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Academic Grades</h1>
          <p className="text-muted-foreground mt-1">View your course grades and academic performance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-2">Current GPA</div>
                <div className="text-4xl font-bold text-primary">{gpa}</div>
                <div className="text-xs text-muted-foreground mt-2">Out of 4.0</div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-2">Courses Taken</div>
                <div className="text-4xl font-bold text-blue-600">{studentGrades.length}</div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-2">Average Score</div>
                <div className="text-4xl font-bold text-green-600">
                  {studentGrades.length > 0 
                    ? Math.round(studentGrades.reduce((sum, g) => sum + g.score, 0) / studentGrades.length)
                    : 0}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-2">Status</div>
                <Badge className="mx-auto block w-fit" variant="outline">
                  {Number(gpa) >= 3.0 ? 'Good Standing' : 'On Track'}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {studentGrades.length > 0 && (
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Grade Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="course" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="score" fill="#0d47a1" name="Score" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Grade Details</CardTitle>
            <CardDescription>Your course grades and performance</CardDescription>
          </CardHeader>
          <CardContent>
            {studentGrades.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No grades available yet
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course Code</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Feedback</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {studentGrades.map((grade, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{grade.courseCode}</TableCell>
                      <TableCell>{grade.score}%</TableCell>
                      <TableCell>
                        <Badge className={getGradeColor(grade.grade)}>
                          {grade.grade}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {grade.score >= 90 && 'Excellent performance!'}
                        {grade.score >= 80 && grade.score < 90 && 'Good work!'}
                        {grade.score >= 70 && grade.score < 80 && 'Satisfactory'}
                        {grade.score < 70 && 'Needs improvement'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
