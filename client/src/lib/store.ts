import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Course, COURSES } from './data';

interface RegistrationState {
  registeredCourseCodes: string[];
  registerCourse: (courseCode: string) => { success: boolean; message: string };
  dropCourse: (courseCode: string) => void;
  getRegisteredCourses: () => Course[];
  getTotalCredits: () => number;
}

interface TeacherState {
  taughtCourses: string[];
  addCourse: (courseCode: string) => boolean;
  removeCourse: (courseCode: string) => void;
  getTaughtCourses: () => Course[];
}

export const useRegistrationStore = create<RegistrationState>()(
  persist(
    (set, get) => ({
      registeredCourseCodes: [],

      getRegisteredCourses: () => {
        const codes = get().registeredCourseCodes;
        return COURSES.filter((c) => codes.includes(c.code));
      },

      getTotalCredits: () => {
        const courses = get().getRegisteredCourses();
        return courses.reduce((sum, c) => sum + c.credits, 0);
      },

      registerCourse: (courseCode: string) => {
        const state = get();
        const course = COURSES.find((c) => c.code === courseCode);

        if (!course) {
          return { success: false, message: 'Course not found' };
        }

        if (state.registeredCourseCodes.includes(courseCode)) {
          return { success: false, message: 'Already registered for this course' };
        }

        const currentCourses = state.getRegisteredCourses();
        const hasConflict = currentCourses.some((c) => {
           const days1 = c.days.split(',');
           const days2 = course.days.split(',');
           const shareDay = days1.some(d => days2.includes(d));
           if (!shareDay) return false;

           const [start1H, start1M] = c.time_start.split(':').map(Number);
           const [end1H, end1M] = c.time_end.split(':').map(Number);
           const start1 = start1H * 60 + start1M;
           const end1 = end1H * 60 + end1M;

           const [start2H, start2M] = course.time_start.split(':').map(Number);
           const [end2H, end2M] = course.time_end.split(':').map(Number);
           const start2 = start2H * 60 + start2M;
           const end2 = end2H * 60 + end2M;

           return Math.max(start1, start2) < Math.min(end1, end2);
        });

        if (hasConflict) {
          return { success: false, message: 'Time conflict with another registered course' };
        }

        if (state.getTotalCredits() + course.credits > 18) {
           return { success: false, message: 'Maximum 18 credits allowed' };
        }
        
        if (course.seats_taken >= course.seats_total) {
            return { success: false, message: 'Course is full' };
        }

        set((state) => ({
          registeredCourseCodes: [...state.registeredCourseCodes, courseCode],
        }));
        
        return { success: true, message: 'Successfully registered' };
      },

      dropCourse: (courseCode: string) => {
        set((state) => ({
          registeredCourseCodes: state.registeredCourseCodes.filter((c) => c !== courseCode),
        }));
      },
    }),
    {
      name: 'registration-storage',
    }
  )
);

export const useTeacherStore = create<TeacherState>()(
  persist(
    (set, get) => ({
      taughtCourses: [],

      getTaughtCourses: () => {
        const codes = get().taughtCourses;
        return COURSES.filter((c) => codes.includes(c.code));
      },

      addCourse: (courseCode: string) => {
        const state = get();
        if (state.taughtCourses.includes(courseCode)) {
          return false;
        }
        set((state) => ({
          taughtCourses: [...state.taughtCourses, courseCode],
        }));
        return true;
      },

      removeCourse: (courseCode: string) => {
        set((state) => ({
          taughtCourses: state.taughtCourses.filter((c) => c !== courseCode),
        }));
      },
    }),
    {
      name: 'teacher-storage',
    }
  )
);
