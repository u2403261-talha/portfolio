export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  expectedGraduation: string;
}

export const educationList: EducationEntry[] = [
  {
    id: 'rset-btech-cse',
    degree: 'B.Tech Computer Science and Engineering',
    institution: 'Rajagiri School of Engineering & Technology',
    location: 'Kochi, Kerala',
    expectedGraduation: 'Expected Graduation: 2028',
  },
];
