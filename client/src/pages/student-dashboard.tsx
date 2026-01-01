import { useState } from "react";
import { Layout } from "@/components/layout";
import { COURSES } from "@/lib/data";
import { CourseCard } from "@/components/course-card";
import { ScheduleView } from "@/components/schedule-view";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search, IdCard, BookOpen, Calendar, CreditCard, GraduationCap, FileText, Bell, Clock, TrendingUp } from "lucide-react";
import { useRegistrationStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function StudentDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [, setLocation] = useLocation();
  const { getTotalCredits, getRegisteredCourses } = useRegistrationStore();
  const totalCredits = getTotalCredits();
  const registeredCount = getRegisteredCourses().length;

  const filteredCourses = COURSES.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.dept.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row gap-6 md:items-end justify-between">
           <div>
              <h1 className="text-3xl font-display font-bold text-foreground">Student Dashboard</h1>
              <p className="text-muted-foreground mt-1">Manage your course schedule and academic plan.</p>
           </div>
           
           <div className="flex gap-4">
              <div className="bg-card border rounded-xl p-4 min-w-[140px] shadow-sm hover:shadow-md transition-all cursor-pointer group" onClick={() => setLocation("/id-card")}>
                 <div className="flex items-center justify-between mb-1">
                   <div className="text-sm text-muted-foreground font-medium">Digital ID</div>
                   <IdCard className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                 </div>
                 <div className="text-sm font-bold text-primary">View ID Card →</div>
              </div>
              <div className="bg-card border rounded-xl p-4 min-w-[140px] shadow-sm">
                 <div className="text-sm text-muted-foreground font-medium">Credits</div>
                 <div className={`text-2xl font-bold ${totalCredits > 18 ? 'text-destructive' : 'text-primary'}`}>
                    {totalCredits} <span className="text-sm font-normal text-muted-foreground">/ 18</span>
                 </div>
              </div>
              <div className="bg-card border rounded-xl p-4 min-w-[140px] shadow-sm">
                 <div className="text-sm text-muted-foreground font-medium">Courses</div>
                 <div className="text-2xl font-bold text-foreground">{registeredCount}</div>
              </div>
           </div>
        </div>

        <Tabs defaultValue="browse" className="w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <TabsList className="grid w-full sm:w-auto grid-cols-2">
              <TabsTrigger value="browse">Browse Courses</TabsTrigger>
              <TabsTrigger value="schedule">My Schedule</TabsTrigger>
            </TabsList>
            
            <div className="relative w-full sm:w-72">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
               <Input 
                 placeholder="Search courses, codes, depts..." 
                 className="pl-9 bg-background"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 data-testid="input-search-courses"
               />
            </div>
          </div>

          <TabsContent value="browse" className="space-y-6">
             {filteredCourses.length === 0 ? (
               <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed">
                  <p className="text-muted-foreground">No courses found matching your search.</p>
                  <Button variant="link" onClick={() => setSearchTerm("")} data-testid="button-clear-search">Clear Search</Button>
               </div>
             ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredCourses.map(course => (
                    <CourseCard key={course.code} course={course} />
                  ))}
               </div>
             )}
          </TabsContent>

          <TabsContent value="schedule">
            <div className="grid lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2">
                  <div className="bg-card border rounded-xl p-1 shadow-sm overflow-hidden">
                    <div className="p-4 border-b bg-muted/20">
                      <h3 className="font-semibold flex items-center gap-2">
                        Weekly Timetable
                      </h3>
                    </div>
                    <div className="p-4">
                      <ScheduleView />
                    </div>
                  </div>
               </div>

               <div className="space-y-6">
                  <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
                    <div className="p-4 border-b bg-muted/20">
                       <h3 className="font-semibold">Registered Courses</h3>
                    </div>
                    <div className="divide-y max-h-[500px] overflow-y-auto">
                       {registeredCount === 0 ? (
                         <div className="p-8 text-center text-sm text-muted-foreground">
                            No courses registered yet.
                         </div>
                       ) : (
                         getRegisteredCourses().map(course => (
                           <div key={course.code} className="p-4 flex justify-between items-center group hover:bg-muted/50 transition-colors">
                              <div>
                                 <div className="font-medium text-sm">{course.code}</div>
                                 <div className="text-xs text-muted-foreground">{course.title}</div>
                              </div>
                              <div className="text-right text-xs">
                                 <div>{course.days}</div>
                                 <div className="text-muted-foreground">{course.time_start}</div>
                              </div>
                           </div>
                         ))
                       )}
                    </div>
                  </div>
               </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
