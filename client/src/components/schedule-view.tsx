import { Course } from "@/lib/data";
import { useRegistrationStore } from "@/lib/store";

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const START_HOUR = 8;
const END_HOUR = 17; // 5 PM

export function ScheduleView() {
  const { getRegisteredCourses } = useRegistrationStore();
  const courses = getRegisteredCourses();

  // Helper to calculate position
  const getPosition = (timeStr: string) => {
    const [h, m] = timeStr.split(':').map(Number);
    return (h - START_HOUR) * 60 + m;
  };

  return (
    <div className="overflow-x-auto rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="min-w-[600px] relative">
        {/* Header Row */}
        <div className="grid grid-cols-6 border-b divide-x">
          <div className="p-3 text-center text-sm font-semibold text-muted-foreground bg-muted/20">Time</div>
          {DAYS.map(day => (
            <div key={day} className="p-3 text-center text-sm font-semibold text-foreground bg-muted/10">
              {day}
            </div>
          ))}
        </div>

        {/* Time Grid */}
        <div className="relative grid grid-cols-6 divide-x h-[540px]"> 
          {/* Time Labels Column */}
          <div className="bg-muted/5 relative">
            {Array.from({ length: END_HOUR - START_HOUR + 1 }).map((_, i) => (
              <div 
                key={i} 
                className="absolute w-full text-right pr-2 text-xs text-muted-foreground border-t border-dashed border-border/50"
                style={{ top: `${i * 60}px`, height: '60px' }}
              >
                <span className="-translate-y-1/2 block pt-1">{START_HOUR + i}:00</span>
              </div>
            ))}
          </div>

          {/* Days Columns */}
          {DAYS.map(day => (
            <div key={day} className="relative bg-background">
               {/* Background Grid Lines */}
               {Array.from({ length: END_HOUR - START_HOUR + 1 }).map((_, i) => (
                  <div 
                    key={i} 
                    className="absolute w-full border-t border-dashed border-border/30 h-[60px]"
                    style={{ top: `${i * 60}px` }}
                  />
               ))}

               {/* Course Blocks */}
               {courses.map(course => {
                  if (!course.days.includes(day)) return null;

                  const startMinutes = getPosition(course.time_start);
                  const endMinutes = getPosition(course.time_end);
                  const duration = endMinutes - startMinutes;

                  return (
                    <div
                      key={course.code}
                      className="absolute left-1 right-1 rounded-md bg-primary/90 text-primary-foreground p-1.5 text-xs shadow-sm overflow-hidden border border-primary-foreground/20 hover:bg-primary z-10"
                      style={{
                        top: `${startMinutes}px`,
                        height: `${duration}px`
                      }}
                      title={`${course.title} (${course.time_start} - ${course.time_end})`}
                    >
                      <div className="font-bold truncate">{course.code}</div>
                      <div className="truncate opacity-90 text-[10px]">{course.time_start}</div>
                    </div>
                  );
               })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
