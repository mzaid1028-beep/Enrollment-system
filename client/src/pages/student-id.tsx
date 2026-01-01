import { motion } from "framer-motion";
import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";
import { GraduationCap, MapPin, Calendar, Hash, ShieldCheck } from "lucide-react";

export default function StudentID() {
  const { user } = useAuth();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -180 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotateY: 0,
      transition: { 
        type: "spring" as const, 
        stiffness: 100, 
        damping: 15,
        duration: 0.8 
      } 
    },
  };

  return (
    <Layout>
      <motion.div
        className="flex flex-col items-center justify-center min-h-[80vh] space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={{ hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0 } }}>
          <h1 className="text-4xl font-display font-bold text-center bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Digital ID Card
          </h1>
          <p className="text-muted-foreground text-center mt-2">Your official university identification</p>
        </motion.div>

        <motion.div
          variants={cardVariants}
          style={{ perspective: 1000 }}
          whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
          className="relative w-full max-w-[400px] aspect-[1.6/1]"
        >
          <Card className="w-full h-full border-none shadow-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-primary/20 text-white relative">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl -ml-24 -mb-24" />
            
            <CardContent className="h-full p-0 flex flex-col">
              {/* Header */}
              <div className="p-6 flex items-center justify-between border-b border-white/10 bg-white/5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-white/10 rounded-lg flex items-center justify-center border border-white/20">
                    <GraduationCap className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold tracking-tight">UniPortal</h2>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-primary-foreground/60">University System</p>
                  </div>
                </div>
                <Badge variant="outline" className="border-primary-foreground/30 text-primary-foreground bg-primary/20">
                  Active 2025/26
                </Badge>
              </div>

              {/* Body */}
              <div className="flex-1 p-6 flex gap-6">
                <div className="flex-1 space-y-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Full Name</p>
                    <p className="text-xl font-bold">{user?.username || "Demo Student"}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Student ID</p>
                      <div className="flex items-center gap-2">
                        <Hash className="h-3 w-3 text-primary" />
                        <p className="text-sm font-semibold">{user?.id?.toString() || "S001"}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Program</p>
                      <p className="text-sm font-semibold">B.S. Computer Science</p>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center gap-4 border-t border-white/5">
                    <div className="flex items-center gap-1.5 text-[10px] text-white/60">
                      <Calendar className="h-3 w-3" />
                      Valid until 06/2026
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-white/60">
                      <ShieldCheck className="h-3 w-3" />
                      Verified
                    </div>
                  </div>
                </div>

                <div className="w-24 flex flex-col items-center justify-start space-y-4">
                  <div className="w-24 h-24 rounded-xl border-2 border-white/20 bg-white/5 overflow-hidden shadow-inner flex items-center justify-center">
                    <div className="h-20 w-20 bg-primary/20 rounded-lg flex items-center justify-center">
                      <GraduationCap className="h-10 w-10 text-primary/40" />
                    </div>
                  </div>
                  <div className="w-full bg-white p-1 rounded-sm">
                    {/* Mock QR Code */}
                    <div className="grid grid-cols-6 gap-0.5">
                      {Array.from({ length: 36 }).map((_, i) => (
                        <div key={i} className={`h-1.5 w-1.5 ${Math.random() > 0.5 ? 'bg-black' : 'bg-transparent'}`} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Bar */}
              <div className="h-2 w-full bg-gradient-to-r from-primary via-blue-500 to-purple-500" />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
          <Badge variant="outline" className="px-4 py-1.5 text-xs text-muted-foreground border-slate-200">
            Digital Signature: {Math.random().toString(36).substring(7).toUpperCase()}
          </Badge>
        </motion.div>
      </motion.div>
    </Layout>
  );
}
