import { motion } from "framer-motion";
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

const gradeToGPA = (grade: string): number => {
  const gradeMap: { [key: string]: number } = {
    'A+': 4.0, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'D-': 0.7,
    'F': 0.0
  };
  return gradeMap[grade] || 0.0;
};

export default function StudentGrades() {
  const studentId = 'S001';
  const studentGrades = MOCK_GRADES.filter(g => g.studentId === studentId);
  
  const gpa = studentGrades.length > 0 
    ? (studentGrades.reduce((sum, g) => sum + gradeToGPA(g.grade), 0) / studentGrades.length).toFixed(2)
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <Layout>
      <motion.div
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-display font-bold text-foreground">Academic Grades</h1>
          <p className="text-muted-foreground mt-1">View your course grades and academic performance</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[
            { label: 'Current GPA', value: gpa, unit: 'Out of 4.0', color: 'text-primary' },
            { label: 'Courses Taken', value: studentGrades.length, color: 'text-blue-600' },
            { label: 'Average Score', value: studentGrades.length > 0 ? Math.round(studentGrades.reduce((sum, g) => sum + g.score, 0) / studentGrades.length) : 0, unit: '%', color: 'text-green-600' },
            { label: 'Performance Status', value: Number(gpa) >= 3.5 ? 'Excellent' : Number(gpa) >= 3.0 ? 'Good' : 'Fair', color: Number(gpa) >= 3.5 ? 'text-green-600' : Number(gpa) >= 3.0 ? 'text-blue-600' : 'text-yellow-600' },
          ].map((stat, idx) => (
            <motion.div key={idx} variants={itemVariants} whileHover={{ scale: 1.03, y: -4 }} transition={{ type: "spring", stiffness: 300 }}>
              <Card className="shadow-sm hover:shadow-xl transition-all overflow-hidden relative cursor-pointer">
                <motion.div
                  className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl -mr-8 -mt-8"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: idx * 0.3 }}
                />
                <CardContent className="pt-6 relative z-10">
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-2">{stat.label}</div>
                    <motion.div
                      className={`text-4xl font-bold ${stat.color}`}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      {stat.value}
                    </motion.div>
                    {stat.unit && <div className="text-xs text-muted-foreground mt-2">{stat.unit}</div>}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          <motion.div variants={itemVariants}>
            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-2">Status</div>
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Badge className="mx-auto block w-fit" variant="outline">
                      {Number(gpa) >= 3.0 ? 'Good Standing' : 'On Track'}
                    </Badge>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {studentGrades.length > 0 && (
          <motion.div variants={itemVariants}>
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Grade Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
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
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <motion.div variants={itemVariants}>
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Grade Details</CardTitle>
              <CardDescription>Your course grades and performance</CardDescription>
            </CardHeader>
            <CardContent>
              {studentGrades.length === 0 ? (
                <motion.div
                  className="text-center py-12 text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  No grades available yet
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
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
                        <motion.tr
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + idx * 0.1 }}
                          className="hover:bg-muted/50 transition-colors"
                        >
                          <TableCell className="font-medium">{grade.courseCode}</TableCell>
                          <TableCell>{grade.score}%</TableCell>
                          <TableCell>
                            <Badge className={getGradeColor(grade.grade)}>
                              {grade.grade}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {grade.score >= 90 && '✨ Excellent performance!'}
                            {grade.score >= 80 && grade.score < 90 && '👍 Good work!'}
                            {grade.score >= 70 && grade.score < 80 && 'Satisfactory'}
                            {grade.score < 70 && '⚠️ Needs improvement'}
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </Layout>
  );
}
