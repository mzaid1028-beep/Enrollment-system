import { motion } from "framer-motion";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Users } from "lucide-react";

const daysSchedule = [
  { day: "Monday", classes: [
    { code: "CS101", name: "Data Structures", time: "09:00-10:30", room: "A-201", instructor: "Dr. Smith", type: "Lecture" },
    { code: "MATH101", name: "Calculus II", time: "11:00-12:30", room: "B-102", instructor: "Prof. Johnson", type: "Lecture" },
    { code: "CS101", name: "DS Lab", time: "14:00-16:00", room: "Lab-1", instructor: "Mr. Davis", type: "Lab" },
  ]},
  { day: "Tuesday", classes: [
    { code: "ENG101", name: "English Composition", time: "09:00-10:30", room: "C-305", instructor: "Ms. Brown", type: "Lecture" },
    { code: "PHY101", name: "Physics I", time: "11:00-12:30", room: "D-101", instructor: "Dr. Wilson", type: "Lecture" },
  ]},
  { day: "Wednesday", classes: [
    { code: "CS102", name: "OOP Concepts", time: "09:00-10:30", room: "A-201", instructor: "Dr. Miller", type: "Lecture" },
    { code: "MATH102", name: "Linear Algebra", time: "14:00-15:30", room: "B-305", instructor: "Prof. Taylor", type: "Lecture" },
  ]},
  { day: "Thursday", classes: [
    { code: "PHY101", name: "Physics Lab", time: "10:00-12:00", room: "Lab-2", instructor: "Dr. Wilson", type: "Lab" },
    { code: "CS102", name: "OOP Lab", time: "14:00-16:00", room: "Lab-1", instructor: "Dr. Miller", type: "Lab" },
  ]},
  { day: "Friday", classes: [
    { code: "CS101", name: "DS Tutorial", time: "10:00-11:00", room: "A-201", instructor: "Dr. Smith", type: "Tutorial" },
    { code: "ENG101", name: "Writing Workshop", time: "13:00-14:30", room: "C-305", instructor: "Ms. Brown", type: "Workshop" },
  ]},
];

export default function StudentTimetable() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  const classVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  };

  const getTypeColor = (type: string) => {
    if (type === "Lecture") return "bg-blue-500/20 text-blue-300 border-blue-500/50";
    if (type === "Lab") return "bg-purple-500/20 text-purple-300 border-purple-500/50";
    return "bg-cyan-500/20 text-cyan-300 border-cyan-500/50";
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
          <h1 className="text-4xl font-display font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Class Timetable</h1>
          <p className="text-muted-foreground mt-2">Your weekly schedule with all classes and sessions</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {daysSchedule.map((daySchedule, dayIdx) => (
            <motion.div key={daySchedule.day} variants={itemVariants}>
              <Card className="shadow-sm border-cyan-500/30 bg-gradient-to-br from-slate-900/50 to-slate-800/50 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-cyan-600/80 to-blue-600/80 pb-4">
                  <motion.h3
                    className="text-xl font-bold text-white"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: dayIdx * 0.1 }}
                  >
                    {daySchedule.day}
                  </motion.h3>
                </CardHeader>
                <CardContent className="p-4">
                  <motion.div
                    className="space-y-3"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {daySchedule.classes.map((cls, idx) => (
                      <motion.div
                        key={idx}
                        variants={classVariants}
                        whileHover={{ scale: 1.02, x: 4, backgroundColor: "rgba(100, 200, 255, 0.2)" }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="border-l-4 border-cyan-500 bg-slate-800/50 p-4 rounded-r-lg hover:bg-slate-800/80 transition-all duration-200 cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-bold text-cyan-300">{cls.code}</p>
                            <p className="font-semibold text-foreground">{cls.name}</p>
                          </div>
                          <Badge className={getTypeColor(cls.type)} variant="outline">
                            {cls.type}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-3 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4 text-cyan-400" />
                            <span>{cls.time}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4 text-purple-400" />
                            <span>{cls.room}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4 text-blue-400" />
                            <span>{cls.instructor}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </Layout>
  );
}
