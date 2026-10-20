/**
 * UniSathi - Pure Logic & Calculations
 * Tested with node:test for fast feedback
 */

import type { University, UniversityCourse, UniMatchProfile, UniMatchResult, DocumentUploadItem } from '../types/index.ts';

// Standard official peg: 1 INR = 1.60 NPR
export const INR_TO_NPR_RATE = 1.60;

/**
 * Converts Indian Rupee (INR) to Nepalese Rupee (NPR)
 */
export function convertINRtoNPR(amountINR: number): number {
  if (isNaN(amountINR) || amountINR < 0) return 0;
  return Math.round(amountINR * INR_TO_NPR_RATE);
}

/**
 * Converts Nepalese Rupee (NPR) to Indian Rupee (INR)
 */
export function convertNPRtoINR(amountNPR: number): number {
  if (isNaN(amountNPR) || amountNPR < 0) return 0;
  return Math.round(amountNPR / INR_TO_NPR_RATE);
}

/**
 * Format currency with South Asian comma grouping (lakhs & thousands)
 */
export function formatCurrency(amountINR: number, currency: 'INR' | 'NPR' = 'INR'): string {
  const finalAmount = currency === 'NPR' ? convertINRtoNPR(amountINR) : amountINR;
  const prefix = currency === 'NPR' ? 'Rs. ' : 'INR ';
  
  if (finalAmount === 0) return `${prefix}0`;
  
  // Format to Indian numbering system (e.g. 1,50,000)
  return `${prefix}${finalAmount.toLocaleString('en-IN')}`;
}

/**
 * Checks if student percentage and stream meet minimum course eligibility
 */
export function checkCourseEligibility(
  course: UniversityCourse,
  studentPercentage: number,
  studentQualification: string
): { isEligible: boolean; shortfallPercentage: number; message: string } {
  if (studentPercentage >= course.minPercentageNEB) {
    return {
      isEligible: true,
      shortfallPercentage: 0,
      message: `Eligible: Your ${studentPercentage}% exceeds the minimum requirement of ${course.minPercentageNEB}% in NEB.`
    };
  }

  const shortfall = Number((course.minPercentageNEB - studentPercentage).toFixed(1));
  return {
    isEligible: false,
    shortfallPercentage: shortfall,
    message: `Shortfall of ${shortfall}%: Course requires minimum ${course.minPercentageNEB}% in NEB / +2 equivalent.`
  };
}

/**
 * Calculate transparent UniMatch score based on real university data
 */
export function calculateMatchScore(
  profile: UniMatchProfile,
  university: University
): UniMatchResult {
  let score = 0;
  const reasons: string[] = [];
  
  // 1. Course & Stream Matching (up to 30 points)
  const eligibleCourses: UniversityCourse[] = [];
  const matchingCourses = university.courses.filter(c => {
    if (!profile.preferredDegree) return true;
    const targetDeg = profile.preferredDegree.toLowerCase();
    const courseDeg = c.degree.toLowerCase();
    const courseName = c.name.toLowerCase();

    // Check degree or course name matching
    const degreeMatch = courseDeg.includes(targetDeg) || targetDeg.includes(courseDeg) || courseName.includes(targetDeg);
    const streamMatch = !profile.preferredStream || c.stream.toLowerCase().includes(profile.preferredStream.toLowerCase());

    // Specialized mappings for diploma and postgraduate
    const isDiplomaTarget = targetDeg.includes('diploma') || targetDeg.includes('polytechnic');
    const isDiplomaCourse = courseDeg.includes('diploma') || courseName.includes('diploma') || courseName.includes('polytechnic');
    if (isDiplomaTarget) return isDiplomaCourse;

    const isMasterTarget = targetDeg.includes('mba') || targetDeg.includes('mca') || targetDeg.includes('m.tech') || targetDeg.includes('m.sc') || targetDeg.includes('ll.m') || targetDeg.includes('m.pharm');
    if (isMasterTarget) {
      if (targetDeg.includes('mba') && (courseDeg.includes('mba') || courseName.includes('mba'))) return true;
      if (targetDeg.includes('mca') && (courseDeg.includes('mca') || courseName.includes('mca'))) return true;
      if (targetDeg.includes('m.tech') && (courseDeg.includes('m.tech') || courseDeg.includes('me') || courseName.includes('m.tech'))) return true;
      if (targetDeg.includes('m.sc') && (courseDeg.includes('m.sc') || courseDeg.includes('msc') || courseName.includes('m.sc'))) return true;
      if (targetDeg.includes('ll.m') && (courseDeg.includes('ll.m') || courseName.includes('law') || courseName.includes('ll.m'))) return true;
    }

    const isLateralTarget = targetDeg.includes('lateral');
    if (isLateralTarget) {
      return courseDeg.includes('b.tech') || courseDeg.includes('b.e');
    }

    return degreeMatch || streamMatch;
  });

  if (matchingCourses.length > 0) {
    score += 30;
    reasons.push(`Offers ${matchingCourses.length} matching course(s) in ${profile.preferredDegree || profile.preferredStream || 'your field'}`);
    
    // Check which are academically eligible
    for (const c of matchingCourses) {
      if (profile.percentage >= c.minPercentageNEB) {
        eligibleCourses.push(c);
      }
    }
  } else {
    // Has courses generally
    score += 10;
  }

  // 2. Academic Qualification & Marks (up to 25 points)
  const lowestMinReq = university.courses.reduce((min, c) => Math.min(min, c.minPercentageNEB), 100);
  if (profile.percentage >= lowestMinReq + 10) {
    score += 25;
    reasons.push(`Your ${profile.percentage}% in ${profile.currentQualification} comfortably exceeds the entry benchmark`);
  } else if (profile.percentage >= lowestMinReq) {
    score += 20;
    reasons.push(`Your academic score of ${profile.percentage}% meets standard admission cutoffs`);
  } else {
    score += 8;
    reasons.push(`Direct entry is competitive; may require university entrance test or foundation counseling`);
  }

  // 3. Tuition Budget Fit (up to 25 points)
  const lowestTuition = university.courses.reduce((min, c) => Math.min(min, c.annualTuitionINR), Infinity);
  let budgetFit: 'Well within budget' | 'Within budget' | 'Slightly above budget' | 'Above budget' = 'Within budget';

  if (profile.annualTuitionBudgetINR > 0) {
    if (lowestTuition <= profile.annualTuitionBudgetINR * 0.8) {
      score += 25;
      budgetFit = 'Well within budget';
      reasons.push(`Annual tuition starting at ${formatCurrency(lowestTuition, 'INR')} is well within your budget`);
    } else if (lowestTuition <= profile.annualTuitionBudgetINR) {
      score += 22;
      budgetFit = 'Within budget';
      reasons.push(`Tuition aligns with your planned annual investment`);
    } else if (lowestTuition <= profile.annualTuitionBudgetINR * 1.2) {
      score += 12;
      budgetFit = 'Slightly above budget';
      reasons.push(`Tuition is slightly above budget, but scholarship options can bridge the gap`);
    } else {
      score += 5;
      budgetFit = 'Above budget';
      reasons.push(`Tuition is above your specified budget threshold`);
    }
  } else {
    score += 15;
  }

  // 4. Preferred State / Location (up to 10 points)
  const isOpenToAllIndia = !profile.preferredStates || 
                           profile.preferredStates.length === 0 || 
                           profile.preferredStates.includes('Anywhere in India') ||
                           profile.preferredStates.includes('Any State in India');

  if (isOpenToAllIndia) {
    score += 10;
    reasons.push(`Located in ${university.city}, ${university.state} (matches your All-India open preference)`);
  } else if (profile.preferredStates && profile.preferredStates.length > 0) {
    // Check state match or state name substring (e.g. "Delhi NCR" matches "Delhi" or "Uttar Pradesh" Greater Noida)
    const matchedState = profile.preferredStates.find(st => 
      university.state.toLowerCase().includes(st.toLowerCase()) || 
      st.toLowerCase().includes(university.state.toLowerCase()) ||
      (st === 'Delhi NCR' && (university.state === 'Delhi' || university.city.includes('Noida') || university.city.includes('Gurgaon')))
    );
    if (matchedState) {
      score += 10;
      reasons.push(`Located in ${university.city}, ${university.state} (matches your preferred region)`);
    } else {
      score += 3;
    }
  } else {
    score += 7;
  }

  // 5. Nepali Community & Support (up to 10 points)
  if (university.nepalSupport.nepaliStudentCount >= 50) {
    score += 5;
    reasons.push(`Thriving Nepali student community (${university.nepalSupport.nepaliStudentCount}+ Nepali students enrolled)`);
  }
  if (university.nepalSupport.equivalenceSupport) {
    score += 5;
    reasons.push(`Provides official Tribhuvan University (TU) / NEB Equivalence guidance`);
  }

  // Cap score at 97% to adhere to ethical truth-in-advertising guidelines (no guaranteed admission)
  const finalScore = Math.min(97, Math.max(35, Math.round(score)));

  return {
    university,
    matchScore: finalScore,
    reasons,
    budgetFit,
    eligibleCourses: eligibleCourses.length > 0 ? eligibleCourses : matchingCourses
  };
}

/**
 * Filter universities based on search text and multi-criteria filters
 */
export function filterUniversities(
  universities: University[],
  params: {
    search?: string;
    state?: string;
    stream?: string;
    degree?: string;
    type?: string;
    maxBudgetINR?: number;
    hasNepaliCommunity?: boolean;
    hasScholarships?: boolean;
  }
): University[] {
  return universities.filter(uni => {
    // Search query
    if (params.search && params.search.trim() !== '') {
      const q = params.search.toLowerCase().trim();
      const matchName = uni.name.toLowerCase().includes(q) || uni.shortName.toLowerCase().includes(q);
      const matchCity = uni.city.toLowerCase().includes(q) || uni.state.toLowerCase().includes(q);
      const matchCourse = uni.courses.some(c => c.name.toLowerCase().includes(q) || c.degree.toLowerCase().includes(q));
      if (!matchName && !matchCity && !matchCourse) return false;
    }

    // State filter
    if (params.state && params.state !== 'All' && params.state !== '') {
      if (uni.state !== params.state) return false;
    }

    // University type
    if (params.type && params.type !== 'All' && params.type !== '') {
      if (uni.type !== params.type) return false;
    }

    // Stream filter
    if (params.stream && params.stream !== 'All' && params.stream !== '') {
      const hasStream = uni.courses.some(c => c.stream === params.stream);
      if (!hasStream) return false;
    }

    // Degree filter
    if (params.degree && params.degree !== 'All' && params.degree !== '') {
      const hasDegree = uni.courses.some(c => c.degree === params.degree);
      if (!hasDegree) return false;
    }

    // Budget filter
    if (params.maxBudgetINR && params.maxBudgetINR > 0) {
      const lowestFee = Math.min(...uni.courses.map(c => c.annualTuitionINR));
      if (lowestFee > params.maxBudgetINR) return false;
    }

    // Nepali community filter
    if (params.hasNepaliCommunity) {
      if (uni.nepalSupport.nepaliStudentCount < 20) return false;
    }

    // Scholarships available
    if (params.hasScholarships) {
      if (uni.scholarshipsAvailable.length === 0) return false;
    }

    return true;
  });
}

/**
 * Calculate missing required documents
 */
export function calculateMissingDocsCount(documents: DocumentUploadItem[]): number {
  return documents.filter(doc => doc.required && doc.status !== 'Uploaded' && doc.status !== 'Verified').length;
}
