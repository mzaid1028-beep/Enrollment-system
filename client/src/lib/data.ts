export interface Course {
  code: string;
  title: string;
  dept: string;
  credits: number;
  days: string;
  time_start: string;
  time_end: string;
  seats_total: number;
  seats_taken: number;
  prereq: string;
  description?: string;
}

export const COURSES: Course[] = [
  {
    code: 'CS101',
    title: 'Intro to CS',
    dept: 'CS',
    credits: 3,
    days: 'Mon,Wed',
    time_start: '09:00',
    time_end: '10:15',
    seats_total: 40,
    seats_taken: 32, // Simulate some taken seats
    prereq: '',
    description: 'Fundamental concepts of programming and computer science.'
  },
  {
    code: 'CS102',
    title: 'Data Structures',
    dept: 'CS',
    credits: 3,
    days: 'Tue,Thu',
    time_start: '10:30',
    time_end: '11:45',
    seats_total: 30,
    seats_taken: 15,
    prereq: 'CS101',
    description: 'Advanced data organization and manipulation algorithms.'
  },
  {
    code: 'MATH201',
    title: 'Calculus I',
    dept: 'Math',
    credits: 4,
    days: 'Mon,Wed,Fri',
    time_start: '11:00',
    time_end: '11:50',
    seats_total: 50,
    seats_taken: 48,
    prereq: '',
    description: 'Limits, derivatives, integrals, and their applications.'
  },
  {
    code: 'PHYS150',
    title: 'Physics I',
    dept: 'Physics',
    credits: 4,
    days: 'Tue,Thu',
    time_start: '09:00',
    time_end: '10:15',
    seats_total: 35,
    seats_taken: 0,
    prereq: '',
    description: 'Mechanics, heat, wave motion, and sound.'
  },
  {
    code: 'HIST210',
    title: 'Modern History',
    dept: 'History',
    credits: 3,
    days: 'Mon',
    time_start: '13:00',
    time_end: '15:30',
    seats_total: 25,
    seats_taken: 5,
    prereq: '',
    description: 'Global history from the 18th century to present.'
  },
  {
    code: 'CS303',
    title: 'Algorithms',
    dept: 'CS',
    credits: 3,
    days: 'Tue,Thu',
    time_start: '12:00',
    time_end: '13:15',
    seats_total: 25,
    seats_taken: 20,
    prereq: 'CS102',
    description: 'Design and analysis of efficient algorithms.'
  },
  {
    code: 'CHEM101',
    title: 'General Chemistry',
    dept: 'Chemistry',
    credits: 4,
    days: 'Mon,Wed',
    time_start: '14:00',
    time_end: '15:15',
    seats_total: 30,
    seats_taken: 29,
    prereq: '',
    description: 'Atomic structure, chemical bonding, and stoichiometry.'
  },
];
