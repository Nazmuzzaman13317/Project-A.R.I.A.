
import { Exam } from './types';

// Data parsed from the 'Fall Term - 2025' image
export const EXAMS: Exam[] = [
  { name: 'MATH 103 CT 01', date: '2025-12-07T09:00:00' },
  { name: 'GEBS 101 CT 01', date: '2025-12-10T09:00:00' }, // Note: original OCR had 10.11.2025, assuming DD.MM.YYYY
  { name: 'NE 141 CT 01', date: '2025-12-14T09:00:00' },
  { name: 'CSE 121 CT 01', date: '2025-12-17T09:00:00' },
  { name: 'NE 105 CT 01', date: '2025-12-21T09:00:00' },
  { name: 'CHEM 101 CT 01', date: '2025-12-24T09:00:00' },
  { name: 'MATH 103 CT 02', date: '2025-12-28T09:00:00' },
  { name: 'GEBS 101 CT 02', date: '2025-12-31T09:00:00' },
  { name: 'NE 141 CT 02', date: '2026-01-04T09:00:00' },
  { name: 'CHEM 101 CT 02', date: '2026-01-07T09:00:00' },
  { name: 'MATH 103 MID-TERM', date: '2026-01-18T09:00:00' },
  { name: 'GEBS 101 MID-TERM', date: '2026-01-21T09:00:00' },
  { name: 'CHEM 101 MID-TERM', date: '2026-01-25T09:00:00' },
  { name: 'CSE 121 MID-TERM', date: '2026-01-28T09:00:00' },
  { name: 'NE 141 MID-TERM', date: '2026-02-01T09:00:00' },
  { name: 'NE 105 MID-TERM', date: '2026-02-04T09:00:00' },
  { name: 'NE 141 CT 02', date: '2026-02-08T09:00:00' },
  { name: 'NE 105 CT 02', date: '2026-02-11T09:00:00' },
  { name: 'MATH 103 CT 03', date: '2026-02-15T09:00:00' },
  { name: 'GEBS 101 CT 03', date: '2026-02-18T09:00:00' },
  { name: 'CHEM 101 CT 03', date: '2026-02-22T09:00:00' },
  { name: 'CSE 121 CT 03', date: '2026-02-25T09:00:00' },
  { name: 'NE 141 CT 03', date: '2026-03-01T09:00:00' },
  { name: 'NE 105 CT 03', date: '2026-03-04T09:00:00' },
];

export const COURSES: string[] = [
    'CT/MT', 'MATH 103', 'NE 141', 'NE 105', 'CSE 121', 
    'LANG 102', 'CHEM 101', 'CSE 122', 'GEBS-101', 'LANG 174', 'CHEM 102'
];
