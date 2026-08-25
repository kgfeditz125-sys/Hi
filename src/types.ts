export interface Student {
  id: string;
  name: string;
  rollNo: number;
  class: number;
  monthlyFee: number;
  paymentStatus: 'Paid' | 'Not Paid';
  lastUpdated?: string;
  notes?: string;
}

export interface AdminStats {
  totalStudents: number;
  paidCount: number;
  notPaidCount: number;
  feePerStudent: number;
  totalCollected: number;
  totalPending: number;
}

export interface ClassOffering {
  id: string;
  standard: string;
  classNumber: number;
  fee: number;
  feeFormatted: string;
  focus: string[];
  description: string;
  badge?: string;
}

export const CLASS_9_STUDENTS_INITIAL: Omit<Student, 'id'>[] = [
  { name: 'Mahad Alam', rollNo: 1, class: 9, monthlyFee: 1500, paymentStatus: 'Paid' },
  { name: 'Sushant Kumar', rollNo: 2, class: 9, monthlyFee: 1500, paymentStatus: 'Not Paid' },
  { name: 'Muhammad Hanzala', rollNo: 3, class: 9, monthlyFee: 1500, paymentStatus: 'Paid' },
  { name: 'Priyanshu Raja', rollNo: 4, class: 9, monthlyFee: 1500, paymentStatus: 'Not Paid' },
  { name: 'Inayat Malik', rollNo: 5, class: 9, monthlyFee: 1500, paymentStatus: 'Paid' },
  { name: 'Balaji', rollNo: 6, class: 9, monthlyFee: 1500, paymentStatus: 'Paid' },
  { name: 'Nayab Malik', rollNo: 7, class: 9, monthlyFee: 1500, paymentStatus: 'Not Paid' },
  { name: 'Atick', rollNo: 8, class: 9, monthlyFee: 1500, paymentStatus: 'Paid' },
];

export const ACADEMY_CLASSES: ClassOffering[] = [
  {
    id: 'class-6',
    standard: 'Class 6',
    classNumber: 6,
    fee: 1000,
    feeFormatted: '₹1,000',
    description: 'Transition from primary to middle school with structured arithmetic and basic science concepts.',
    focus: ['Basic Science Foundations', 'Core Mathematics & Mental Math', 'Reading Comprehension', 'Weekly Practice Sheets']
  },
  {
    id: 'class-7',
    standard: 'Class 7',
    classNumber: 7,
    fee: 1000,
    feeFormatted: '₹1,000',
    description: 'Deepen logical thinking and conceptual grasp across Science and Mathematics.',
    focus: ['Algebra & Geometry Fundamentals', 'Physics & Chemistry Basics', 'Analytical Problem Solving', 'Regular Revision Quizzes']
  },
  {
    id: 'class-8',
    standard: 'Class 8',
    classNumber: 8,
    fee: 1300,
    feeFormatted: '₹1,300',
    description: 'Crucial bridge year preparing students for high school rigour with analytical reasoning.',
    focus: ['Pre-Secondary Science Modules', 'Advanced Algebraic Concepts', 'Experimental Understanding', 'Doubt Clearing Sessions']
  },
  {
    id: 'class-9',
    standard: 'Class 9',
    classNumber: 9,
    fee: 1500,
    feeFormatted: '₹1,500',
    badge: 'Special Batch',
    description: 'The definitive foundation year for high school boards and competitive exam orientation.',
    focus: ['NCERT Depth & Numerical Practice', 'Physics, Chemistry & Biology Focus', 'Structured Mathematics Drills', 'Personalized Mentorship']
  },
  {
    id: 'class-10',
    standard: 'Class 10',
    classNumber: 10,
    fee: 1500,
    feeFormatted: '₹1,500',
    badge: 'Board Preparation',
    description: 'Comprehensive board exam preparation with disciplined revision and test series.',
    focus: ['Full Syllabus Mastery', 'Previous Years Question Solving', 'Time-management Drills', 'Continuous Academic Evaluation']
  }
];

export const CONTACT_INFO = {
  name: 'Rankers Academy',
  guidance: 'Under the guidance of Javed Sir',
  tagline: 'Building Strong Foundations. Creating Future Rankers.',
  phone: '9507114836',
  phoneDisplay: '+91 95071 14836',
  phoneTel: 'tel:9507114836',
  address: 'Gayatri Mandir, Near Dr. Amit Ranjan, Mahisouri Jamui',
  instagramUrl: 'https://www.instagram.com/rankersacademy_._?igsi=MWx0MjgxanZlbmg3cw==',
  mapsUrl: 'https://maps.app.goo.gl/3zitaTCTyVsgkdWBA',
  alternateMapsUrl: 'https://maps.app.goo.gl/vg5TD3aLvk7hNX1x6',
};
