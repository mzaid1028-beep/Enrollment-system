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
  enrollmentDate: string;
  gpa: number;
  status: 'active' | 'inactive';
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

const firstNames = ['John', 'Sarah', 'Michael', 'Emma', 'David', 'Lisa', 'James', 'Jennifer', 'Robert', 'Mary', 'William', 'Patricia', 'Richard', 'Linda', 'Joseph', 'Barbara', 'Thomas', 'Susan', 'Charles', 'Jessica', 'Christopher', 'Karen', 'Daniel', 'Nancy', 'Matthew', 'Lisa', 'Mark', 'Betty', 'Donald', 'Margaret', 'Steven', 'Sandra', 'Paul', 'Ashley', 'Andrew', 'Kimberly', 'Joshua', 'Donna', 'Kenneth', 'Carol', 'Kevin', 'Michelle'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Peterson', 'Phillips', 'Campbell', 'Parker'];

export function generateMockStudents(count: number): StudentRecord[] {
  const students: StudentRecord[] = [];
  for (let i = 0; i < count; i++) {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[i % lastNames.length];
    students.push({
      studentId: `S${String(i + 1).padStart(3, '0')}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@university.edu`,
      enrollmentDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
      gpa: Number((2.5 + Math.random() * 1.5).toFixed(2)),
      status: Math.random() > 0.1 ? 'active' : 'inactive'
    });
  }
  return students;
}

export const MOCK_STUDENTS: StudentRecord[] = generateMockStudents(40);

export const MOCK_FEES: FeeRecord[] = MOCK_STUDENTS.slice(0, 10).flatMap((student, idx) => [
  { 
    studentId: student.studentId, 
    amount: 5000, 
    dueDate: '2025-01-15', 
    status: ['paid', 'pending', 'overdue'][idx % 3] as any, 
    paidDate: idx % 3 === 0 ? '2025-01-10' : undefined,
    description: 'Spring Semester Tuition' 
  },
  { 
    studentId: student.studentId, 
    amount: 500, 
    dueDate: '2025-02-01', 
    status: idx % 2 === 0 ? 'paid' : 'pending', 
    paidDate: idx % 2 === 0 ? '2025-01-28' : undefined,
    description: 'Lab Fee' 
  },
]);

export const MOCK_GRADES: Grade[] = MOCK_STUDENTS.slice(0, 15).flatMap(student => [
  { studentId: student.studentId, courseCode: 'CS101', grade: ['A', 'A-', 'B+', 'B'][Math.floor(Math.random() * 4)], score: 80 + Math.random() * 20 },
  { studentId: student.studentId, courseCode: 'MATH201', grade: ['A', 'B', 'B-', 'C+'][Math.floor(Math.random() * 4)], score: 75 + Math.random() * 25 },
]);

export const MOCK_ATTENDANCE: AttendanceRecord[] = MOCK_STUDENTS.slice(0, 10).flatMap(student => 
  Array.from({ length: 12 }, (_, i) => ({
    studentId: student.studentId,
    courseCode: 'CS101',
    date: new Date(2025, 0, 6 + i * 2).toISOString().split('T')[0],
    present: Math.random() > 0.15
  }))
);
