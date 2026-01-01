import { motion } from "framer-motion";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  BookOpen, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  FileText,
  PlusCircle,
  MoreVertical
} from "lucide-react";

const TEACHER_COURSES = [
  { code: "CS101", title: "Data Structures", students: 45, nextClass: "Today, 09:00 AM", room: "A-201" },
  { code: "CS102", title: "OOP Concepts", students: 38, nextClass: "Tomorrow, 11:00 AM", room: "B-102" },
];

export default function TeacherDashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Layout>
      <motion.div 
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">Teacher Portal</h1>
            <p className="text-muted-foreground mt-1">Manage your courses, students, and grading.</p>
          </div>
          <Button className="bg-gradient-to-r from-primary to-blue-600">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Announcement
          </Button>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
          variants={containerVariants}
        >
          {[
            { label: "Total Students", value: "83", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Active Courses", value: "2", icon: BookOpen, color: "text-purple-600", bg: "bg-purple-50" },
            { label: "Attendance Avg", value: "92%", icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
            { label: "Pending Tasks", value: "5", icon: Clock, color: "text-orange-600", bg: "bg-orange-50" },
          ].map((stat, i) => (
            <motion.div key={i} variants={itemVariants} whileHover={{ y: -5 }}>
              <Card className="border-none shadow-sm hover:shadow-md transition-all">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2 rounded-lg ${stat.bg}`}>
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <Badge variant="outline" className="text-[10px] opacity-60">This Term</Badge>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div className="lg:col-span-2 space-y-6" variants={itemVariants}>
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Current Courses</CardTitle>
                <CardDescription>Courses you are currently teaching this semester.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {TEACHER_COURSES.map((course, i) => (
                  <div key={i} className="group p-4 rounded-xl border border-slate-100 hover:border-primary/20 hover:bg-primary/5 transition-all cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                          {course.code}
                        </div>
                        <div>
                          <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">{course.title}</h4>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Users className="h-3 w-3" /> {course.students} Students
                            </span>
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" /> {course.nextClass}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div className="space-y-6" variants={itemVariants}>
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2">
                <Button variant="outline" className="justify-start h-12">
                  <FileText className="mr-2 h-4 w-4 text-blue-500" />
                  Mark Attendance
                </Button>
                <Button variant="outline" className="justify-start h-12">
                  <TrendingUp className="mr-2 h-4 w-4 text-green-500" />
                  Update Grades
                </Button>
                <Button variant="outline" className="justify-start h-12">
                  <Users className="mr-2 h-4 w-4 text-purple-500" />
                  View Students
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </Layout>
  );
}
