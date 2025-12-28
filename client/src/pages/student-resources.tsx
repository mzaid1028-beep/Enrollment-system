import { motion } from "framer-motion";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, FileText, Play, BookOpen } from "lucide-react";

const courseResources = [
  {
    courseCode: "CS101",
    courseName: "Data Structures",
    resources: [
      { id: 1, type: "Lecture", title: "Introduction to Arrays and Lists", file: "CS101_L1.pdf", date: "2025-01-10", size: "2.5 MB" },
      { id: 2, type: "Video", title: "Arrays Implementation Tutorial", file: "CS101_V1.mp4", date: "2025-01-10", size: "145 MB" },
      { id: 3, type: "Slide", title: "Data Structures Fundamentals", file: "CS101_S1.pptx", date: "2025-01-12", size: "8.3 MB" },
      { id: 4, type: "Assignment", title: "Assignment 1: Array Operations", file: "CS101_A1.pdf", date: "2025-01-15", size: "1.2 MB" },
    ]
  },
  {
    courseCode: "MATH101",
    courseName: "Calculus II",
    resources: [
      { id: 5, type: "Lecture", title: "Integration Techniques", file: "MATH101_L2.pdf", date: "2025-01-11", size: "3.1 MB" },
      { id: 6, type: "Video", title: "Solving Complex Integrals", file: "MATH101_V2.mp4", date: "2025-01-12", size: "200 MB" },
      { id: 7, type: "Assignment", title: "Practice Problems Set 2", file: "MATH101_P2.pdf", date: "2025-01-14", size: "0.9 MB" },
    ]
  },
  {
    courseCode: "ENG101",
    courseName: "English Composition",
    resources: [
      { id: 8, type: "Slide", title: "Essay Writing Guidelines", file: "ENG101_S1.pptx", date: "2025-01-09", size: "4.2 MB" },
      { id: 9, type: "Lecture", title: "Grammar & Punctuation", file: "ENG101_L1.pdf", date: "2025-01-11", size: "2.8 MB" },
      { id: 10, type: "Video", title: "Critical Writing Techniques", file: "ENG101_V1.mp4", date: "2025-01-13", size: "180 MB" },
    ]
  },
];

export default function StudentResources() {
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

  const resourceVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  };

  const getResourceIcon = (type: string) => {
    switch(type) {
      case "Lecture": return <FileText className="h-5 w-5 text-blue-400" />;
      case "Video": return <Play className="h-5 w-5 text-purple-400" />;
      case "Slide": return <BookOpen className="h-5 w-5 text-cyan-400" />;
      case "Assignment": return <FileText className="h-5 w-5 text-orange-400" />;
      default: return <Download className="h-5 w-5" />;
    }
  };

  const getResourceColor = (type: string) => {
    switch(type) {
      case "Lecture": return "bg-blue-500/20 text-blue-300 border-blue-500/50";
      case "Video": return "bg-purple-500/20 text-purple-300 border-purple-500/50";
      case "Slide": return "bg-cyan-500/20 text-cyan-300 border-cyan-500/50";
      case "Assignment": return "bg-orange-500/20 text-orange-300 border-orange-500/50";
      default: return "bg-slate-500/20 text-slate-300 border-slate-500/50";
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
          <h1 className="text-4xl font-display font-bold bg-gradient-to-r from-indigo-400 to-blue-500 bg-clip-text text-transparent">Course Resources</h1>
          <p className="text-muted-foreground mt-2">Access lecture notes, videos, and course materials</p>
        </motion.div>

        <motion.div
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {courseResources.map((course, courseIdx) => (
            <motion.div key={course.courseCode} variants={itemVariants}>
              <Card className="shadow-sm border-indigo-500/30 bg-gradient-to-br from-slate-900/50 to-slate-800/50 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-indigo-600/80 to-blue-600/80 pb-4">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: courseIdx * 0.1 }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-indigo-200 text-sm font-semibold">{course.courseCode}</p>
                        <h3 className="text-xl font-bold text-white">{course.courseName}</h3>
                      </div>
                      <Badge className="bg-indigo-400/30 text-indigo-200 border-indigo-500/50">
                        {course.resources.length} Resources
                      </Badge>
                    </div>
                  </motion.div>
                </CardHeader>
                <CardContent className="p-6">
                  <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {course.resources.map((resource, idx) => (
                      <motion.div
                        key={resource.id}
                        variants={resourceVariants}
                        className="border border-indigo-500/30 bg-slate-800/50 rounded-lg p-4 hover:bg-slate-800 transition-colors"
                      >
                        <div className="flex items-start gap-3 mb-3">
                          {getResourceIcon(resource.type)}
                          <div className="flex-1">
                            <Badge className={getResourceColor(resource.type)} variant="outline">
                              {resource.type}
                            </Badge>
                          </div>
                        </div>
                        <h4 className="font-semibold text-foreground mb-2">{resource.title}</h4>
                        <div className="text-xs text-muted-foreground mb-3 space-y-1">
                          <p>{resource.file}</p>
                          <p>{resource.date} • {resource.size}</p>
                        </div>
                        <Button
                          size="sm"
                          className="w-full bg-indigo-600 hover:bg-indigo-700 gap-2"
                        >
                          <Download className="h-4 w-4" />
                          Download
                        </Button>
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
