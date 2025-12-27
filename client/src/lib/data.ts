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
  teacher?: string;
}

export interface StudentRecord {
  studentId: string;
  name: string;
  email?: string;
}

export interface Grade {
  studentId: string;
  courseCode: string;
  grade: string;
  score: number;
}

export interface AttendanceRecord {
  studentId: string;
  courseCode: string;
  date: string;
  present: boolean;
}

export interface FeeRecord {
  studentId: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'paid' | 'pending' | 'overdue';
  description: string;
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
    seats_taken: 32,
    prereq: '',
    description: 'Fundamental concepts of programming and computer science.',
    teacher: 'Dr. Sarah Johnson'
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
    description: 'Advanced data organization and manipulation algorithms.',
    teacher: 'Dr. Michael Chen'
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
    description: 'Limits, derivatives, integrals, and their applications.',
    teacher: 'Prof. Emma Williams'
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
    description: 'Mechanics, heat, wave motion, and sound.',
    teacher: 'Dr. James Wilson'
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
    description: 'Global history from the 18th century to present.',
    teacher: 'Prof. Robert Brown'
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
    description: 'Design and analysis of efficient algorithms.',
    teacher: 'Dr. Michael Chen'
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
    description: 'Atomic structure, chemical bonding, and stoichiometry.',
    teacher: 'Dr. Lisa Anderson'
  },
];

export const MOCK_STUDENTS: StudentRecord[] = [
  { studentId: 'S001', name: 'John Smith', email: 'john@university.edu' },
  { studentId: 'S002', name: 'Emma Davis', email: 'emma@university.edu' },
  { studentId: 'S003', name: 'Alex Johnson', email: 'alex@university.edu' },
  { studentId: 'S004', name: 'Sarah Wilson', email: 'sarah@university.edu' },
  { studentId: 'S005', name: 'Michael Brown', email: 'michael@university.edu' },
];

export const MOCK_FEES: FeeRecord[] = [
  { studentId: 'S001', amount: 5000, dueDate: '2025-01-15', status: 'paid', paidDate: '2025-01-10', description: 'Spring Semester Tuition' },
  { studentId: 'S001', amount: 500, dueDate: '2025-02-01', status: 'pending', description: 'Lab Fee' },
  { studentId: 'S002', amount: 5000, dueDate: '2025-01-15', status: 'overdue', description: 'Spring Semester Tuition' },
  { studentId: 'S003', amount: 5000, dueDate: '2025-01-15', status: 'paid', paidDate: '2025-01-12', description: 'Spring Semester Tuition' },
];

export const MOCK_GRADES: Grade[] = [
  { studentId: 'S001', courseCode: 'CS101', grade: 'A', score: 92 },
  { studentId: 'S001', courseCode: 'MATH201', grade: 'B+', score: 87 },
  { studentId: 'S002', courseCode: 'CS101', grade: 'A-', score: 90 },
  { studentId: 'S003', courseCode: 'CS102', grade: 'B', score: 85 },
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { studentId: 'S001', courseCode: 'CS101', date: '2025-01-06', present: true },
  { studentId: 'S001', courseCode: 'CS101', date: '2025-01-08', present: true },
  { studentId: 'S001', courseCode: 'CS101', date: '2025-01-13', present: false },
  { studentId: 'S002', courseCode: 'CS101', date: '2025-01-06', present: true },
  { studentId: 'S002', courseCode: 'CS101', date: '2025-01-08', present: true },
  { studentId: 'S002', courseCode: 'CS101', date: '2025-01-13', present: true },
];
