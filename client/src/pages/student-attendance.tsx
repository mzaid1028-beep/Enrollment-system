import { motion } from "framer-motion";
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
          <h1 className="text-3xl font-display font-bold text-foreground">Attendance Records</h1>
          <p className="text-muted-foreground mt-1">Track your class attendance and participation</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[
            { label: 'Overall Attendance', value: overallAttendance, unit: '%', color: 'text-primary' },
            { label: 'Classes Present', value: studentAttendance.filter(a => a.present).length, color: 'text-green-600' },
            { label: 'Classes Missed', value: studentAttendance.filter(a => !a.present).length, color: 'text-red-600' },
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
                      {stat.value}{stat.unit}
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          <motion.div variants={itemVariants} whileHover={{ scale: 1.03, y: -4 }} transition={{ type: "spring", stiffness: 300 }}>
            <Card className="shadow-sm hover:shadow-xl transition-all cursor-pointer">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-2">Status</div>
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Badge variant={overallAttendance >= 80 ? 'default' : 'destructive'}>
                      {overallAttendance >= 80 ? '✓ Good' : '⚠ At Risk'}
                    </Badge>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Attendance by Course</CardTitle>
              <CardDescription>Your attendance record for each registered course</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {attendanceByCourse.length === 0 ? (
                <motion.div
                  className="text-center py-12 text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  No attendance records yet
                </motion.div>
              ) : (
                <motion.div
                  className="space-y-6"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {attendanceByCourse.map((item, idx) => (
                    <motion.div key={item.course.code} variants={itemVariants}>
                      <div className="space-y-3 pb-6 border-b last:border-b-0">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold">{item.course.code} - {item.course.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              {item.present} / {item.total} classes attended
                            </p>
                          </div>
                          <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.4 + idx * 0.1 }}
                          >
                            <Badge variant={item.percentage >= 80 ? 'default' : 'destructive'}>
                              {item.percentage}%
                            </Badge>
                          </motion.div>
                        </div>
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ delay: 0.5 + idx * 0.1 }}
                          className="origin-left"
                        >
                          <Progress value={item.percentage} className="h-2" />
                        </motion.div>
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
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Attendance Details</CardTitle>
              <CardDescription>Day-by-day attendance records</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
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
                      <motion.tr
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + idx * 0.05 }}
                        whileHover={{ backgroundColor: "var(--color-muted-hover)", x: 4 }}
                        className="hover:bg-muted/80 transition-all duration-200 cursor-pointer"
                      >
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
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </Layout>
  );
}
