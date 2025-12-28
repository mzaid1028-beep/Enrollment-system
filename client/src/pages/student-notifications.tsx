import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, Trash2, CheckCircle } from "lucide-react";

const mockNotifications = [
  { id: 1, type: "announcement", title: "Exam Schedule Released", message: "Final exams schedule has been published. Check the exam section.", time: "2 hours ago", unread: true },
  { id: 2, type: "grades", title: "Grade Posted - CS101", message: "Your grade for Data Structures midterm has been posted: 92/100", time: "5 hours ago", unread: true },
  { id: 3, type: "fee", title: "Fee Payment Due", message: "Spring semester fees are due on 2025-01-15. Pay now to avoid late charges.", time: "1 day ago", unread: false },
  { id: 4, type: "deadline", title: "Assignment Deadline", message: "CS102 OOP Concepts assignment due in 3 days", time: "2 days ago", unread: false },
  { id: 5, type: "announcement", title: "Library Hours Extended", message: "The library is now open until 10 PM on weekdays", time: "3 days ago", unread: false },
  { id: 6, type: "attendance", title: "Low Attendance Alert", message: "Your attendance in ENG101 is below 80%. Please attend more classes.", time: "4 days ago", unread: false },
];

export default function StudentNotifications() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState<string>("all");

  const removeNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const filteredNotifications = filter === "all" 
    ? notifications 
    : notifications.filter(n => n.type === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, x: 30, transition: { duration: 0.2 } },
  };

  const getNotificationColor = (type: string) => {
    switch(type) {
      case "announcement": return "bg-blue-500/20 border-blue-500/50 text-blue-300";
      case "grades": return "bg-green-500/20 border-green-500/50 text-green-300";
      case "fee": return "bg-orange-500/20 border-orange-500/50 text-orange-300";
      case "deadline": return "bg-red-500/20 border-red-500/50 text-red-300";
      case "attendance": return "bg-yellow-500/20 border-yellow-500/50 text-yellow-300";
      default: return "bg-cyan-500/20 border-cyan-500/50 text-cyan-300";
    }
  };

  const getNotificationIcon = (type: string) => {
    switch(type) {
      case "announcement": return "📢";
      case "grades": return "📊";
      case "fee": return "💳";
      case "deadline": return "⏰";
      case "attendance": return "✋";
      default: return "🔔";
    }
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <Layout>
      <motion.div
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-display font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Notifications</h1>
              <p className="text-muted-foreground mt-2">Stay updated with your academic activities</p>
            </div>
            {unreadCount > 0 && (
              <motion.div
                className="text-center"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="text-4xl font-bold text-pink-500">{unreadCount}</div>
                <p className="text-sm text-muted-foreground">Unread</p>
              </motion.div>
            )}
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <div className="flex gap-2 flex-wrap">
            <Button
              onClick={() => setFilter("all")}
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              className={filter === "all" ? "bg-cyan-600" : ""}
            >
              All
            </Button>
            <Button
              onClick={() => setFilter("announcement")}
              variant={filter === "announcement" ? "default" : "outline"}
              size="sm"
              className={filter === "announcement" ? "bg-blue-600" : ""}
            >
              Announcements
            </Button>
            <Button
              onClick={() => setFilter("grades")}
              variant={filter === "grades" ? "default" : "outline"}
              size="sm"
              className={filter === "grades" ? "bg-green-600" : ""}
            >
              Grades
            </Button>
            <Button
              onClick={() => setFilter("fee")}
              variant={filter === "fee" ? "default" : "outline"}
              size="sm"
              className={filter === "fee" ? "bg-orange-600" : ""}
            >
              Fees
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="space-y-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence mode="popLayout">
            {filteredNotifications.map((notification, idx) => (
              <motion.div
                key={notification.id}
                variants={itemVariants}
                layout
              >
                <Card className={`border-l-4 cursor-pointer transition-all ${getNotificationColor(notification.type)} ${notification.unread ? "bg-slate-800/80" : "bg-slate-900/50"}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-bold text-foreground">{notification.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                            <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                          </div>
                          {notification.unread && (
                            <motion.div
                              className="w-3 h-3 bg-cyan-500 rounded-full"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {notification.unread && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => markAsRead(notification.id)}
                            className="h-8 w-8 p-0"
                          >
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeNotification(notification.id)}
                          className="h-8 w-8 p-0 text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredNotifications.length === 0 && (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-muted-foreground">No notifications to show</p>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </Layout>
  );
}
