// Types
export interface Student {
  id: string
  name: string
  email: string
  phone: string
  parentName: string
  parentPhone: string
  batchIds: string[]
  feeStatus: 'paid' | 'pending' | 'overdue'
  totalFees: number
  paidFees: number
  joinDate: string
}

export interface Batch {
  id: string
  name: string
  subject: string
  grade: string
  schedule: {
    day: string
    startTime: string
    endTime: string
  }[]
  studentIds: string[]
  fee: number
}

export interface AttendanceRecord {
  id: string
  studentId: string
  batchId: string
  date: string
  status: 'present' | 'absent'
}

export interface Payment {
  id: string
  studentId: string
  amount: number
  date: string
  month: string
  method: 'cash' | 'upi' | 'card' | 'bank'
}

// Sample Data
export const students: Student[] = [
  {
    id: '1',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@email.com',
    phone: '9876543210',
    parentName: 'Rajesh Sharma',
    parentPhone: '9876543211',
    batchIds: ['1', '3'],
    feeStatus: 'paid',
    totalFees: 5000,
    paidFees: 5000,
    joinDate: '2024-01-15',
  },
  {
    id: '2',
    name: 'Priya Patel',
    email: 'priya.patel@email.com',
    phone: '9876543212',
    parentName: 'Vikram Patel',
    parentPhone: '9876543213',
    batchIds: ['2'],
    feeStatus: 'pending',
    totalFees: 4000,
    paidFees: 2000,
    joinDate: '2024-02-01',
  },
  {
    id: '3',
    name: 'Arjun Reddy',
    email: 'arjun.reddy@email.com',
    phone: '9876543214',
    parentName: 'Suresh Reddy',
    parentPhone: '9876543215',
    batchIds: ['1', '2'],
    feeStatus: 'overdue',
    totalFees: 7000,
    paidFees: 3000,
    joinDate: '2023-11-20',
  },
  {
    id: '4',
    name: 'Sneha Gupta',
    email: 'sneha.gupta@email.com',
    phone: '9876543216',
    parentName: 'Amit Gupta',
    parentPhone: '9876543217',
    batchIds: ['3'],
    feeStatus: 'paid',
    totalFees: 3000,
    paidFees: 3000,
    joinDate: '2024-03-05',
  },
  {
    id: '5',
    name: 'Rohan Mehta',
    email: 'rohan.mehta@email.com',
    phone: '9876543218',
    parentName: 'Deepak Mehta',
    parentPhone: '9876543219',
    batchIds: ['1'],
    feeStatus: 'pending',
    totalFees: 4000,
    paidFees: 2500,
    joinDate: '2024-01-25',
  },
  {
    id: '6',
    name: 'Ananya Singh',
    email: 'ananya.singh@email.com',
    phone: '9876543220',
    parentName: 'Rahul Singh',
    parentPhone: '9876543221',
    batchIds: ['2', '3'],
    feeStatus: 'paid',
    totalFees: 6000,
    paidFees: 6000,
    joinDate: '2024-02-15',
  },
  {
    id: '7',
    name: 'Karan Joshi',
    email: 'karan.joshi@email.com',
    phone: '9876543222',
    parentName: 'Manoj Joshi',
    parentPhone: '9876543223',
    batchIds: ['1'],
    feeStatus: 'overdue',
    totalFees: 4000,
    paidFees: 1000,
    joinDate: '2023-12-10',
  },
  {
    id: '8',
    name: 'Ishita Verma',
    email: 'ishita.verma@email.com',
    phone: '9876543224',
    parentName: 'Sanjay Verma',
    parentPhone: '9876543225',
    batchIds: ['2'],
    feeStatus: 'pending',
    totalFees: 4000,
    paidFees: 3000,
    joinDate: '2024-03-01',
  },
]

export const batches: Batch[] = [
  {
    id: '1',
    name: 'Grade 10 Math',
    subject: 'Mathematics',
    grade: '10',
    schedule: [
      { day: 'Monday', startTime: '16:00', endTime: '17:30' },
      { day: 'Wednesday', startTime: '16:00', endTime: '17:30' },
      { day: 'Friday', startTime: '16:00', endTime: '17:30' },
    ],
    studentIds: ['1', '3', '5', '7'],
    fee: 4000,
  },
  {
    id: '2',
    name: 'Grade 10 Science',
    subject: 'Science',
    grade: '10',
    schedule: [
      { day: 'Tuesday', startTime: '16:00', endTime: '17:30' },
      { day: 'Thursday', startTime: '16:00', endTime: '17:30' },
      { day: 'Saturday', startTime: '10:00', endTime: '11:30' },
    ],
    studentIds: ['2', '3', '6', '8'],
    fee: 4000,
  },
  {
    id: '3',
    name: 'Grade 9 English',
    subject: 'English',
    grade: '9',
    schedule: [
      { day: 'Monday', startTime: '18:00', endTime: '19:00' },
      { day: 'Thursday', startTime: '18:00', endTime: '19:00' },
    ],
    studentIds: ['1', '4', '6'],
    fee: 3000,
  },
]

export const attendanceRecords: AttendanceRecord[] = [
  { id: '1', studentId: '1', batchId: '1', date: '2024-03-25', status: 'present' },
  { id: '2', studentId: '3', batchId: '1', date: '2024-03-25', status: 'present' },
  { id: '3', studentId: '5', batchId: '1', date: '2024-03-25', status: 'absent' },
  { id: '4', studentId: '7', batchId: '1', date: '2024-03-25', status: 'present' },
  { id: '5', studentId: '2', batchId: '2', date: '2024-03-26', status: 'present' },
  { id: '6', studentId: '3', batchId: '2', date: '2024-03-26', status: 'absent' },
  { id: '7', studentId: '6', batchId: '2', date: '2024-03-26', status: 'present' },
  { id: '8', studentId: '8', batchId: '2', date: '2024-03-26', status: 'present' },
]

export const payments: Payment[] = [
  { id: '1', studentId: '1', amount: 5000, date: '2024-03-01', month: 'March 2024', method: 'upi' },
  { id: '2', studentId: '2', amount: 2000, date: '2024-03-05', month: 'March 2024', method: 'cash' },
  { id: '3', studentId: '3', amount: 3000, date: '2024-02-28', month: 'February 2024', method: 'bank' },
  { id: '4', studentId: '4', amount: 3000, date: '2024-03-10', month: 'March 2024', method: 'upi' },
  { id: '5', studentId: '5', amount: 2500, date: '2024-03-08', month: 'March 2024', method: 'card' },
  { id: '6', studentId: '6', amount: 6000, date: '2024-03-02', month: 'March 2024', method: 'bank' },
  { id: '7', studentId: '7', amount: 1000, date: '2024-02-15', month: 'February 2024', method: 'cash' },
  { id: '8', studentId: '8', amount: 3000, date: '2024-03-12', month: 'March 2024', method: 'upi' },
]

// Helper functions
export function getStudentById(id: string): Student | undefined {
  return students.find(s => s.id === id)
}

export function getBatchById(id: string): Batch | undefined {
  return batches.find(b => b.id === id)
}

export function getStudentBatches(studentId: string): Batch[] {
  const student = getStudentById(studentId)
  if (!student) return []
  return batches.filter(b => student.batchIds.includes(b.id))
}

export function getBatchStudents(batchId: string): Student[] {
  const batch = getBatchById(batchId)
  if (!batch) return []
  return students.filter(s => batch.studentIds.includes(s.id))
}

export function getStudentPayments(studentId: string): Payment[] {
  return payments.filter(p => p.studentId === studentId)
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':')
  const hour = parseInt(hours)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const hour12 = hour % 12 || 12
  return `${hour12}:${minutes} ${ampm}`
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
