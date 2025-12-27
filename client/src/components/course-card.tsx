import { Course } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Clock, Users, Calendar, AlertCircle } from "lucide-react";
import { useRegistrationStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const { registerCourse, registeredCourseCodes, dropCourse } = useRegistrationStore();
  const { toast } = useToast();
  
  const isRegistered = registeredCourseCodes.includes(course.code);
  const isFull = course.seats_taken >= course.seats_total;

  const handleRegister = () => {
    const result = registerCourse(course.code);
    if (result.success) {
      toast({ title: "Success", description: result.message });
    } else {
      toast({ title: "Registration Failed", description: result.message, variant: "destructive" });
    }
  };

  const handleDrop = () => {
    dropCourse(course.code);
    toast({ title: "Dropped", description: `You have dropped ${course.code}` });
  };

  return (
    <Card className={`flex flex-col h-full overflow-hidden transition-all duration-200 hover:shadow-md ${isRegistered ? 'border-primary/50 bg-primary/5' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-4">
          <div>
            <Badge variant={isRegistered ? "default" : "outline"} className="mb-2">
              {course.code}
            </Badge>
            <CardTitle className="text-lg leading-tight">{course.title}</CardTitle>
          </div>
          <div className="flex flex-col items-end shrink-0">
             <span className="text-2xl font-bold font-display text-primary">{course.credits}</span>
             <span className="text-xs text-muted-foreground uppercase tracking-wider">Credits</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-grow space-y-4">
        {course.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {course.description}
          </p>
        )}
        
        <div className="grid grid-cols-2 gap-y-2 text-sm">
          <div className="flex items-center text-muted-foreground">
            <Calendar className="mr-2 h-4 w-4 opacity-70" />
            <span>{course.days.replace(',', ', ')}</span>
          </div>
          <div className="flex items-center text-muted-foreground">
            <Clock className="mr-2 h-4 w-4 opacity-70" />
            <span>{course.time_start} - {course.time_end}</span>
          </div>
          <div className="flex items-center text-muted-foreground">
             <Users className="mr-2 h-4 w-4 opacity-70" />
             <span>{course.seats_taken} / {course.seats_total} Seats</span>
          </div>
        </div>

        {course.prereq && (
           <div className="flex items-center text-xs text-amber-600 bg-amber-50 p-2 rounded-md border border-amber-100 mt-2">
             <AlertCircle className="mr-2 h-3 w-3" />
             <span>Prereq: {course.prereq}</span>
           </div>
        )}
      </CardContent>

      <CardFooter className="pt-0 mt-auto">
        {isRegistered ? (
          <Button variant="outline" className="w-full border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={handleDrop}>
            Drop Course
          </Button>
        ) : (
          <Button className="w-full" onClick={handleRegister} disabled={isFull}>
            {isFull ? "Waitlist Full" : "Register"}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
