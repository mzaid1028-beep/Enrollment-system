import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MOCK_GRADES, COURSES } from "@/lib/data";
import { Download, Printer, Calendar, Clock, MapPin } from "lucide-react";

const mockExams = [
  { id: 1, courseCode: "CS101", courseName: "Data Structures", date: "2025-01-20", time: "09:00 AM", room: "A-201", duration: "2 hours" },
  { id: 2, courseCode: "MATH101", courseName: "Calculus II", date: "2025-01-22", time: "01:00 PM", room: "B-102", duration: "2 hours" },
  { id: 3, courseCode: "PHY101", courseName: "Physics I", date: "2025-01-25", time: "10:00 AM", room: "C-305", duration: "3 hours" },
];

export default function AdmitCard() {
  const { user } = useAuth();
  const [selectedExam, setSelectedExam] = useState<typeof mockExams[0] | null>(null);

  if (!user) {
    useLocation()[1]("/");
    return null;
  }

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

  const handleDownloadCard = () => {
    // Simulate download
    const element = document.getElementById('admit-card');
    if (element) {
      const printContent = element.innerHTML;
      const originalContent = document.body.innerHTML;
      document.body.innerHTML = printContent;
      window.print();
      document.body.innerHTML = originalContent;
    }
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
          <h1 className="text-4xl font-display font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Exam Admit Cards</h1>
          <p className="text-muted-foreground mt-2">Download and print your exam admit card</p>
        </motion.div>

        {!selectedExam ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {mockExams.map((exam, idx) => (
              <motion.div key={exam.id} variants={itemVariants}>
                <Card className="shadow-sm border-cyan-500/30 bg-gradient-to-br from-slate-900/50 to-slate-800/50 hover:shadow-lg hover:shadow-cyan-500/20 transition-all cursor-pointer overflow-hidden relative group">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  <CardContent className="pt-6 relative z-10">
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-cyan-400 font-semibold mb-1">COURSE CODE</p>
                        <p className="text-xl font-bold text-cyan-300">{exam.courseCode}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Course</p>
                        <p className="font-medium">{exam.courseName}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4 text-cyan-400" />
                          <span>{exam.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-purple-400" />
                          <span>{exam.time}</span>
                        </div>
                      </div>
                      <Button
                        onClick={() => setSelectedExam(exam)}
                        className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 mt-4"
                        data-testid={`button-view-admit-${exam.id}`}
                      >
                        View Admit Card
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="shadow-xl border-cyan-500/50 bg-gradient-to-br from-slate-900 to-slate-800 overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-cyan-600 to-blue-600 pb-8">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="text-center">
                    <p className="text-cyan-100 text-sm font-bold mb-2">OFFICIAL ADMIT CARD</p>
                    <p className="text-white/80 text-xs">University of Excellence</p>
                  </div>
                </motion.div>
              </CardHeader>
              <CardContent className="p-8">
                <div id="admit-card" className="space-y-6 text-foreground">
                  {/* Student Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="border-b border-cyan-500/30 pb-4"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-cyan-400 font-semibold">STUDENT NAME</p>
                        <p className="text-lg font-bold">{user.fullName}</p>
                      </div>
                      <div>
                        <p className="text-xs text-cyan-400 font-semibold">STUDENT ID</p>
                        <p className="text-lg font-bold font-mono">{user.id}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Exam Details */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="text-xs text-cyan-400 font-semibold mb-1">COURSE</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xl font-bold text-cyan-300">{selectedExam.courseCode}</p>
                        <Badge className="bg-purple-500/80">{selectedExam.courseName}</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-cyan-400 font-semibold mb-1">EXAM DATE</p>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-5 w-5 text-cyan-400" />
                          <p className="font-semibold">{selectedExam.date}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-cyan-400 font-semibold mb-1">EXAM TIME</p>
                        <div className="flex items-center gap-2">
                          <Clock className="h-5 w-5 text-purple-400" />
                          <p className="font-semibold">{selectedExam.time}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-cyan-400 font-semibold mb-1">EXAM ROOM</p>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-cyan-400" />
                          <p className="font-semibold">{selectedExam.room}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-cyan-400 font-semibold mb-1">DURATION</p>
                        <p className="font-semibold">{selectedExam.duration}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Important Notice */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-lg p-4 mt-6"
                  >
                    <p className="text-xs text-cyan-300 font-semibold mb-2">⚠️ IMPORTANT INSTRUCTIONS</p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• Arrive 15 minutes before the exam time</li>
                      <li>• Carry a valid ID card (required)</li>
                      <li>• Only approved materials allowed in exam hall</li>
                      <li>• This admit card must be brought to the exam</li>
                    </ul>
                  </motion.div>

                  {/* Signature Area */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex justify-between items-end pt-4 border-t border-cyan-500/30"
                  >
                    <div className="text-center">
                      <div className="w-24 h-12 border border-dashed border-cyan-500/50 rounded mb-1"></div>
                      <p className="text-xs text-muted-foreground">Exam Supervisor</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-cyan-400 font-semibold mb-1">Date Generated:</p>
                      <p className="text-xs">{new Date().toLocaleDateString()}</p>
                    </div>
                  </motion.div>
                </div>
              </CardContent>

              <motion.div
                className="flex gap-3 p-6 border-t border-cyan-500/20 bg-slate-900/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <Button
                  onClick={handleDownloadCard}
                  className="flex-1 bg-cyan-600 hover:bg-cyan-700 gap-2"
                  data-testid="button-download-admit-card"
                >
                  <Download className="h-4 w-4" />
                  Download & Print
                </Button>
                <Button
                  onClick={() => setSelectedExam(null)}
                  variant="outline"
                  className="flex-1 border-cyan-500/30 hover:bg-cyan-500/10"
                >
                  Back
                </Button>
              </motion.div>
            </Card>
          </motion.div>
        )}
      </motion.div>
    </Layout>
  );
}
