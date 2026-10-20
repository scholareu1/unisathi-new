import test from 'node:test';
import assert from 'node:assert/strict';
import {
  convertINRtoNPR,
  convertNPRtoINR,
  formatCurrency,
  checkCourseEligibility,
  calculateMatchScore,
  calculateMissingDocsCount,
  INR_TO_NPR_RATE
} from './matching.ts';
import type { University, UniversityCourse, UniMatchProfile, DocumentUploadItem } from '../types/index.ts';

test('currency conversion accurately reflects 1 INR = 1.60 NPR', () => {
  assert.equal(INR_TO_NPR_RATE, 1.60);
  assert.equal(convertINRtoNPR(100000), 160000);
  assert.equal(convertINRtoNPR(250000), 400000);
  assert.equal(convertINRtoNPR(0), 0);
  assert.equal(convertNPRtoINR(160000), 100000);
});

test('currency formatting adds correct prefixes and comma grouping', () => {
  const inrFormatted = formatCurrency(250000, 'INR');
  assert.ok(inrFormatted.startsWith('INR '), `Expected starting with INR , got ${inrFormatted}`);
  
  const nprFormatted = formatCurrency(250000, 'NPR');
  assert.ok(nprFormatted.startsWith('Rs. '), `Expected starting with Rs., got ${nprFormatted}`);
  assert.ok(nprFormatted.includes('4,00,000'), `Expected 4,00,000 in NPR formatting, got ${nprFormatted}`);
});

test('course eligibility properly checks student percentage against minimum requirement', () => {
  const dummyCourse: UniversityCourse = {
    id: 'c1',
    name: 'B.Tech Computer Science & Engineering',
    degree: 'B.Tech',
    stream: 'Engineering & Tech',
    duration: '4 Years',
    annualTuitionINR: 220000,
    eligibility: 'NEB +2 Science (PCM) with min 60%',
    minPercentageNEB: 60,
    scholarshipUpTo: '30% for 75%+ in NEB'
  };

  const pass = checkCourseEligibility(dummyCourse, 74.5, 'NEB +2 Science');
  assert.equal(pass.isEligible, true);
  assert.equal(pass.shortfallPercentage, 0);

  const fail = checkCourseEligibility(dummyCourse, 55.0, 'NEB +2 Science');
  assert.equal(fail.isEligible, false);
  assert.equal(fail.shortfallPercentage, 5);
});

test('UniMatch scoring gives higher weight to budget fit and eligible courses', () => {
  const dummyUni: University = {
    id: 'uni-1',
    name: 'Vellore Institute of Technology',
    shortName: 'VIT',
    slug: 'vit-vellore',
    city: 'Vellore',
    state: 'Tamil Nadu',
    established: 1984,
    type: 'Deemed University',
    nirfRanking: 11,
    naacGrade: 'A++',
    logoUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=128&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80',
    campusSize: '372 Acres',
    officialWebsite: 'https://vit.ac.in',
    verifiedStatus: true,
    verifiedDate: '2026-03-15',
    overview: 'Premier engineering and research university.',
    courses: [
      {
        id: 'vit-cse',
        name: 'B.Tech Computer Science',
        degree: 'B.Tech',
        stream: 'Engineering & Tech',
        duration: '4 Years',
        annualTuitionINR: 198000,
        eligibility: 'NEB +2 Science (PCM) min 60%',
        minPercentageNEB: 60,
        scholarshipUpTo: 'SAARC 25% waiver'
      }
    ],
    hostelFeesAnnualINR: { nonAc: 65000, ac: 105000 },
    messDetails: 'Nepali and multi-cuisine mess available',
    facilities: ['Wi-Fi', '24/7 Library', 'Sports Complex'],
    placementStats: { averagePackageLPA: 9.2, highestPackageLPA: 102, topRecruiters: ['Microsoft', 'Amazon'], placementRatePercent: 92 },
    scholarshipsAvailable: ['SAARC Merit Waiver'],
    admissionDeadlines: { session: '2026-2027', deadlineDate: '2026-06-30', isOngoing: true },
    nepalSupport: { internationalDesk: true, nepaliStudentCount: 140, nepaliAssociation: 'Nepali Students Cultural Club VIT', equivalenceSupport: true, borderPickupAvailable: false },
    isSampleData: false,
    dataSource: 'Official VIT International Prospectus 2026'
  };

  const highMatchProfile: UniMatchProfile = {
    studentName: 'Rohan Sharma',
    nationality: 'Nepali',
    currentQualification: 'NEB +2 Science',
    percentage: 78,
    preferredDegree: 'B.Tech',
    preferredStream: 'Engineering & Tech',
    preferredStates: ['Tamil Nadu', 'Karnataka'],
    annualTuitionBudgetINR: 250000,
    hostelPreference: 'AC',
    englishTestStatus: 'None / Not Appeared',
    scholarshipNeed: 'Moderate / Nice to have',
    careerInterests: ['Software Engineering', 'AI']
  };

  const result = calculateMatchScore(highMatchProfile, dummyUni);
  assert.ok(result.matchScore >= 80, `Expected matchScore >= 80, got ${result.matchScore}`);
  assert.equal(result.budgetFit, 'Well within budget');
  assert.ok(result.reasons.length >= 3, 'Expected multiple transparent match reasons');
});

test('calculateMissingDocsCount detects pending required documents', () => {
  const docs: DocumentUploadItem[] = [
    { id: 'd1', name: 'SEE / 10th Marksheet', description: 'Copy', required: true, status: 'Uploaded' },
    { id: 'd2', name: '+2 Transcript', description: 'Copy', required: true, status: 'Not Uploaded' },
    { id: 'd3', name: 'Citizenship', description: 'Copy', required: true, status: 'Not Uploaded' },
    { id: 'd4', name: 'Extracurricular Certificates', description: 'Optional', required: false, status: 'Not Uploaded' }
  ];

  const count = calculateMissingDocsCount(docs);
  assert.equal(count, 2);
});

test('UniMatch correctly gives full location score when Anywhere in India is selected', () => {
  const dummyUni: University = {
    id: 'uni-punjab',
    name: 'Chandigarh University',
    shortName: 'CU',
    slug: 'cu-punjab',
    city: 'Mohali',
    state: 'Punjab',
    established: 2012,
    type: 'Private University',
    nirfRanking: 27,
    naacGrade: 'A+',
    logoUrl: 'https://example.com/logo.png',
    bannerUrl: 'https://example.com/banner.png',
    campusSize: '200 Acres',
    officialWebsite: 'https://cuchd.in',
    verifiedStatus: true,
    verifiedDate: '2026-03-01',
    overview: 'North India campus.',
    courses: [
      {
        id: 'cu-dip',
        name: 'Diploma in Computer Science & Engineering (Polytechnic)',
        degree: 'Diploma',
        stream: 'Engineering & Tech',
        duration: '3 Years',
        annualTuitionINR: 75000,
        eligibility: 'Class 10 (SEE) min 45%',
        minPercentageNEB: 45,
        scholarshipUpTo: '30%'
      },
      {
        id: 'cu-mba',
        name: 'Master of Business Administration (MBA)',
        degree: 'MBA',
        stream: 'Management',
        duration: '2 Years',
        annualTuitionINR: 155000,
        eligibility: 'Graduation min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: '30%'
      }
    ],
    hostelFeesAnnualINR: { nonAc: 60000, ac: 85000 },
    messDetails: 'Mess service',
    facilities: ['Wi-Fi'],
    placementStats: { averagePackageLPA: 7.2, highestPackageLPA: 54, topRecruiters: ['Wipro'], placementRatePercent: 90 },
    scholarshipsAvailable: ['CUCET'],
    admissionDeadlines: { session: '2026', deadlineDate: '2026-06-30', isOngoing: true },
    nepalSupport: { internationalDesk: true, nepaliStudentCount: 400, nepaliAssociation: 'Nepali Welfare', equivalenceSupport: true, borderPickupAvailable: true },
    isSampleData: false,
    dataSource: 'CU 2026'
  };

  const anywhereProfile: UniMatchProfile = {
    studentName: 'Aayush Adhikari',
    nationality: 'Nepali',
    currentQualification: 'SEE / 10th Passed',
    percentage: 72,
    preferredDegree: 'Diploma in Engineering',
    preferredStream: 'Engineering & Tech',
    preferredStates: ['Anywhere in India'],
    annualTuitionBudgetINR: 150000,
    hostelPreference: 'Non-AC',
    englishTestStatus: 'None / Not Appeared',
    scholarshipNeed: 'High Priority',
    careerInterests: ['Software Engineering']
  };

  const result = calculateMatchScore(anywhereProfile, dummyUni);
  assert.ok(result.matchScore >= 75, `Expected high match score for anywhere profile, got ${result.matchScore}`);
  assert.ok(result.reasons.some(r => r.includes('All-India open preference')), 'Expected reason indicating All-India preference match');
  assert.ok(result.eligibleCourses.length >= 1, 'Expected at least 1 matching diploma course');
});
