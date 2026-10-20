/**
 * UniSathi - Type Definitions
 * Tagline: One Dream | One Journey | One Sathi
 */

export type DegreeLevel = 'Bachelor' | 'Master' | 'Diploma' | 'Doctorate';

export type UniversityType = 'Central / Government' | 'Deemed University' | 'Private University' | 'Institute of National Importance';

export type CourseStream = 
  | 'Engineering & Tech' 
  | 'Management' 
  | 'Medicine & Health' 
  | 'Applied Sciences' 
  | 'Law & Humanities'
  | 'Computer Applications & IT'
  | 'Pharmacy'
  | 'Polytechnic & Diploma'
  | 'Hospitality & Hotel Mgmt'
  | 'Design & Media';

export interface UniversityCourse {
  id: string;
  name: string;
  degree: string;
  stream: CourseStream | string;
  duration: string;
  annualTuitionINR: number;
  eligibility: string;
  minPercentageNEB: number;
  scholarshipUpTo: string;
  seatsQuota?: string;
}

export interface University {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  city: string;
  state: string;
  established: number;
  type: UniversityType;
  nirfRanking?: number | string;
  naacGrade: 'A++' | 'A+' | 'A' | 'B++' | 'Unaccredited';
  logoUrl: string;
  bannerUrl: string;
  campusSize: string;
  officialWebsite: string;
  verifiedStatus: boolean;
  verifiedDate: string;
  overview: string;
  courses: UniversityCourse[];
  hostelFeesAnnualINR: {
    nonAc: number;
    ac: number;
  };
  messDetails: string;
  facilities: string[];
  placementStats: {
    averagePackageLPA: number;
    highestPackageLPA: number; // Domestic
    highestDomesticPackageLPA?: number;
    highestInternationalPackageLPA?: number;
    highestInternationalPackageText?: string;
    highestDomesticPackageText?: string;
    topRecruiters: string[];
    placementRatePercent: number;
  };
  scholarshipsAvailable: string[];
  admissionDeadlines: {
    session: string;
    deadlineDate: string;
    isOngoing: boolean;
  };
  nepalSupport: {
    internationalDesk: boolean;
    nepaliStudentCount: number;
    nepaliAssociation: string;
    equivalenceSupport: boolean;
    borderPickupAvailable: boolean;
  };
  isSampleData: boolean;
  dataSource: string;
}

export type ScholarshipCoverage = 
  | 'Full Tuition + Living + Stipend' 
  | '100% Tuition Waiver' 
  | '50% Tuition Waiver' 
  | '25-50% Tuition Waiver' 
  | 'Fixed Grant / Allowance';

export type ScholarshipType = 
  | 'Embassy of India Scheme' 
  | 'Indian Government (ICCR)' 
  | 'University SAARC Merit' 
  | 'Need-Based / Financial Aid';

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  type: ScholarshipType;
  coverage: ScholarshipCoverage;
  fundingAmount: string;
  eligibleNationalities: string[];
  eligibleCourses: string[];
  eligibilityCriteria: string[];
  requiredDocuments: string[];
  applicationOpeningDate: string;
  applicationClosingDate: string;
  officialLink: string;
  status: 'Open' | 'Upcoming' | 'Closed';
  verifiedDate: string;
  description: string;
  isSampleData: boolean;
  officialSource: string;
}

export interface UniMatchProfile {
  studentName: string;
  nationality: string;
  currentQualification: string; // e.g. "NEB +2 Science", "NEB +2 Management", "A-Levels", "CBSE 12th"
  percentage: number;
  preferredDegree: string; // e.g. "B.Tech", "BBA", "BSc Nursing", "BCA", "MBBS", "MBA"
  preferredStream: string;
  preferredStates: string[];
  annualTuitionBudgetINR: number;
  hostelPreference: 'Any' | 'Non-AC' | 'AC' | 'Day Scholar';
  englishTestStatus: 'None / Not Appeared' | 'IELTS 6.0+' | 'Not Required by University';
  scholarshipNeed: 'High Priority' | 'Moderate / Nice to have' | 'Not Needed / Self-Financed';
  careerInterests: string[];
}

export interface UniMatchResult {
  university: University;
  matchScore: number;
  reasons: string[];
  budgetFit: 'Well within budget' | 'Within budget' | 'Slightly above budget' | 'Above budget';
  eligibleCourses: UniversityCourse[];
}

export interface SeniorMentor {
  id: string;
  name: string;
  fromCityNepal: string;
  currentUniversity: string;
  universityId: string;
  course: string;
  yearOfStudy: string;
  avatarUrl: string;
  verifiedBadge: boolean;
  languages: string[];
  helpfulAnswersCount: number;
  about: string;
  contactConsentGiven: boolean;
}

export interface QuestionAnswer {
  id: string;
  question: string;
  category: 'Admission & Visas' | 'Campus Life & Hostels' | 'Fees & Scholarships' | 'NEB Equivalence' | 'Food & Culture';
  askedBy: string;
  askedDate: string;
  answers: {
    id: string;
    mentorName: string;
    mentorUni: string;
    mentorFrom: string;
    answerText: string;
    answeredDate: string;
    isVerifiedStudent: boolean;
    upvotes: number;
  }[];
}

export interface DocumentUploadItem {
  id: string;
  name: string;
  description: string;
  required: boolean;
  status: 'Not Uploaded' | 'Uploaded' | 'Verified' | 'Needs Reupload';
  fileName?: string;
  fileSize?: string;
  uploadedAt?: string;
}

export type ApplicationStage = 
  | 'Inquiry Submitted' 
  | 'Documents Under Review' 
  | 'Eligibility Verified' 
  | 'Provisional Offer Received' 
  | 'Admission & Transit Complete';

export interface AdmissionInquiry {
  id: string;
  userId: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  permanentAddressNepal: string;
  selectedUniversityId: string;
  selectedUniversityName: string;
  selectedCourseId: string;
  selectedCourseName: string;
  currentQualification: string;
  marksPercentage: number;
  status: ApplicationStage;
  counselorNotes?: string;
  documents: DocumentUploadItem[];
  missingDocumentsCount: number;
  createdAt: string;
  updatedAt: string;
  consentGiven: boolean;
}

export interface UserAccount {
  id: string;
  userIdCode?: string; // e.g. UID-NP-9428
  name: string;
  email: string;
  phone: string;
  role: 'student' | 'admin' | 'mentor';
  cityInNepal?: string;
  currentEducation?: string;
  avatar?: string;
  savedUniversityIds: string[];
  savedScholarshipIds: string[];
  compareListIds: string[];
  savedMatchProfile?: UniMatchProfile;
  inquiries: AdmissionInquiry[];
  isVerified: boolean;
}
