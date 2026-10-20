import { University, Scholarship, SeniorMentor, QuestionAnswer, UserAccount } from '../types/index.ts';

export const INITIAL_UNIVERSITIES: University[] = [
  {
    id: 'uni-vit-vellore',
    name: 'Vellore Institute of Technology',
    shortName: 'VIT Vellore',
    slug: 'vit-vellore',
    city: 'Vellore',
    state: 'Tamil Nadu',
    established: 1984,
    type: 'Deemed University',
    nirfRanking: 11,
    naacGrade: 'A++',
    logoUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=160&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&auto=format&fit=crop&q=80',
    campusSize: '372 Acres',
    officialWebsite: 'https://vit.ac.in',
    verifiedStatus: true,
    verifiedDate: '2026-03-10',
    overview: 'Consistently ranked among the top 15 engineering institutions in India by NIRF. VIT attracts hundreds of students from Nepal annually with state-of-the-art research laboratories, ABET-accredited engineering programs, and outstanding international placement records.',
    courses: [
      {
        id: 'vit-btech-cse',
        name: 'B.Tech in Computer Science & Engineering',
        degree: 'B.Tech',
        stream: 'Engineering & Tech',
        duration: '4 Years',
        annualTuitionINR: 198000,
        eligibility: 'NEB +2 Science (PCM) with minimum 60% aggregate (or 50% for SC/ST)',
        minPercentageNEB: 60,
        scholarshipUpTo: '25% to 50% SAARC merit waiver',
        seatsQuota: 'International / Direct Quota Available'
      },
      {
        id: 'vit-btech-ece',
        name: 'B.Tech in Electronics & Communication',
        degree: 'B.Tech',
        stream: 'Engineering & Tech',
        duration: '4 Years',
        annualTuitionINR: 176000,
        eligibility: 'NEB +2 Science (PCM) with minimum 60%',
        minPercentageNEB: 60,
        scholarshipUpTo: '30% SAARC Merit'
      },
      {
        id: 'vit-bba',
        name: 'Bachelor of Business Administration (BBA)',
        degree: 'BBA',
        stream: 'Management',
        duration: '3 Years',
        annualTuitionINR: 135000,
        eligibility: 'NEB +2 any stream with minimum 55%',
        minPercentageNEB: 55,
        scholarshipUpTo: '20% Merit Waiver'
      },
      {
        id: 'vit-bca',
        name: 'Bachelor of Computer Applications (BCA)',
        degree: 'BCA',
        stream: 'Engineering & Tech',
        duration: '3 Years',
        scholarshipUpTo: '25% Merit Waiver'
      },
      {
        id: 'vit-mtech-cse',
        name: 'M.Tech in Computer Science & Engineering',
        degree: 'M.Tech',
        stream: 'Engineering & Tech',
        duration: '2 Years',
        annualTuitionINR: 190000,
        eligibility: 'B.Tech / B.E / MCA / M.Sc in relevant field with min 60%',
        minPercentageNEB: 60,
        scholarshipUpTo: '30% SAARC Graduate Merit Scholarship'
      },
      {
        id: 'vit-mba',
        name: 'Master of Business Administration (MBA)',
        degree: 'MBA',
        stream: 'Management',
        duration: '2 Years',
        annualTuitionINR: 210000,
        eligibility: 'Bachelor Degree in any discipline with min 55%',
        minPercentageNEB: 55,
        scholarshipUpTo: '25% International Tuition Concession'
      },
      {
        id: 'vit-mca',
        name: 'Master of Computer Applications (MCA)',
        degree: 'MCA',
        stream: 'Engineering & Tech',
        duration: '2 Years',
        annualTuitionINR: 145000,
        eligibility: 'BCA / B.Sc Computer Science / B.Sc with Math with min 55%',
        minPercentageNEB: 55,
        scholarshipUpTo: '20% Merit Waiver'
      }
    ],
    hostelFeesAnnualINR: {
      nonAc: 68000,
      ac: 115000
    },
    messDetails: 'Specialized North Indian, South Indian, and special dietary mess blocks. Separate dining halls with pure vegetarian & non-veg counters.',
    facilities: [
      '24/7 Air-Conditioned Central Library',
      'High Performance Computing Cluster',
      'Multi-cuisine Food Courts',
      'Olympic-sized Swimming Pool & Indoor Stadium',
      'On-Campus Health Centre with Ambulances',
      'Dedicated International Relations Office'
    ],
    placementStats: {
      averagePackageLPA: 9.4,
      highestPackageLPA: 54.75, // Domestic
      highestDomesticPackageLPA: 54.75,
      highestInternationalPackageLPA: 102.0,
      highestDomesticPackageText: '₹54.75 LPA (Domestic)',
      highestInternationalPackageText: '₹1.02 Cr (International - Microsoft USA)',
      topRecruiters: ['Microsoft', 'Amazon', 'Qualcomm', 'Intel', 'JP Morgan Chase', 'TCS Ninja'],
      placementRatePercent: 94
    },
    scholarshipsAvailable: [
      'VIT SAARC Merit Scholarship (25-50% waiver)',
      'Undergraduate International Scholarship Scheme'
    ],
    admissionDeadlines: {
      session: '2026-2027 Academic Session',
      deadlineDate: '2026-06-30',
      isOngoing: true
    },
    nepalSupport: {
      internationalDesk: true,
      nepaliStudentCount: 180,
      nepaliAssociation: 'Nepali Students Cultural Wing VIT',
      equivalenceSupport: true,
      borderPickupAvailable: false
    },
    isSampleData: true,
    dataSource: 'VIT International Admissions Bulletin 2026'
  },
  {
    id: 'uni-mahe-manipal',
    name: 'Manipal Academy of Higher Education',
    shortName: 'MAHE Manipal',
    slug: 'mahe-manipal',
    city: 'Manipal',
    state: 'Karnataka',
    established: 1953,
    type: 'Deemed University',
    nirfRanking: 6,
    naacGrade: 'A++',
    logoUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=160&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1200&auto=format&fit=crop&q=80',
    campusSize: '313 Acres',
    officialWebsite: 'https://manipal.edu',
    verifiedStatus: true,
    verifiedDate: '2026-03-12',
    overview: 'An Institution of Eminence deemed to be University. Kasturba Medical College (KMC) and Manipal Institute of Technology (MIT) are legendary institutions with strong cultural and academic bonds to Nepal, including a vast Nepali alumni network worldwide.',
    courses: [
      {
        id: 'mahe-btech-cse',
        name: 'B.Tech Computer Science & Engineering',
        degree: 'B.Tech',
        stream: 'Engineering & Tech',
        duration: '4 Years',
        annualTuitionINR: 325000,
        eligibility: 'NEB +2 Science with Physics, Math & Chemistry min 60%',
        minPercentageNEB: 60,
        scholarshipUpTo: 'MAHE International Merit (up to 20%)',
        seatsQuota: 'International Admissions Desk'
      },
      {
        id: 'mahe-bsc-nursing',
        name: 'B.Sc Nursing',
        degree: 'BSc Nursing',
        stream: 'Medicine & Health',
        duration: '4 Years',
        annualTuitionINR: 155000,
        eligibility: 'NEB +2 Science (PCB) with min 50% in aggregate',
        minPercentageNEB: 50,
        scholarshipUpTo: 'Need-based concession available'
      },
      {
        id: 'mahe-bpharm',
        name: 'Bachelor of Pharmacy (B.Pharm)',
        degree: 'B.Pharm',
        stream: 'Medicine & Health',
        duration: '4 Years',
        annualTuitionINR: 245000,
        eligibility: 'NEB +2 Science (PCM or PCB) with min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: 'KMC Academic Award'
      },
      {
        id: 'mahe-bba',
        name: 'BBA (Honors) Professional',
        degree: 'BBA',
        stream: 'Management',
        duration: '3 Years',
        annualTuitionINR: 210000,
        eligibility: 'NEB +2 any discipline with min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: 'Merit List Scholarship'
      }
    ],
    hostelFeesAnnualINR: {
      nonAc: 82000,
      ac: 138000
    },
    messDetails: 'High-hygiene ISO certified hostel cafeterias with dedicated North Indian, Continental, and South Indian stations.',
    facilities: [
      'Marena 6-storey Indoor Sports Complex',
      'Tertiary Care Teaching Hospital (KMC)',
      'High-speed Wi-Fi across scenic coastal campus',
      'Simulation & Virtual Anatomy Labs',
      'Vibrant Nepali Student Community'
    ],
    placementStats: {
      averagePackageLPA: 10.8,
      highestPackageLPA: 54.7,
      highestDomesticPackageLPA: 54.7,
      highestInternationalPackageLPA: 85.0,
      highestDomesticPackageText: '₹54.70 LPA (Domestic)',
      highestInternationalPackageText: '₹85.00 LPA (International - UK/Europe)',
      topRecruiters: ['Google', 'Goldman Sachs', 'Cisco', 'Deloitte', 'Pfizer', 'Novartis'],
      placementRatePercent: 93
    },
    scholarshipsAvailable: [
      'Scholarships for Academy of General Education Students',
      'Freeship and Merit-cum-Means Scholarships'
    ],
    admissionDeadlines: {
      session: '2026-2027 Admissions',
      deadlineDate: '2026-07-15',
      isOngoing: true
    },
    nepalSupport: {
      internationalDesk: true,
      nepaliStudentCount: 220,
      nepaliAssociation: 'Manipal Nepali Society',
      equivalenceSupport: true,
      borderPickupAvailable: false
    },
    isSampleData: true,
    dataSource: 'MAHE Manipal Admissions Office 2026'
  },
  {
    id: 'uni-chandigarh-cu',
    name: 'Chandigarh University',
    shortName: 'CU Punjab',
    slug: 'chandigarh-university',
    city: 'Mohali',
    state: 'Punjab',
    established: 2012,
    type: 'Private University',
    nirfRanking: 27,
    naacGrade: 'A+',
    logoUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=160&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=1200&auto=format&fit=crop&q=80',
    campusSize: '200 Acres',
    officialWebsite: 'https://cuchd.in',
    verifiedStatus: true,
    verifiedDate: '2026-03-05',
    overview: 'One of the fastest-growing universities in North India, heavily favored by Nepali students due to accessible fee structures, easy highway and rail access from Nepal border points (Birgunj, Nepalgunj, Banbasa), and generous CUCET academic scholarships up to 50%.',
    courses: [
      {
        id: 'cu-btech-cse',
        name: 'B.Tech in Artificial Intelligence & Machine Learning',
        degree: 'B.Tech',
        stream: 'Engineering & Tech',
        duration: '4 Years',
        annualTuitionINR: 160000,
        eligibility: 'NEB +2 Science (PCM) with min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: 'Up to 50% CUCET Nepal Scholarship',
        seatsQuota: 'Open for Nepali Citizens'
      },
      {
        id: 'cu-bba',
        name: 'Bachelor of Business Administration (BBA)',
        degree: 'BBA',
        stream: 'Management',
        duration: '3 Years',
        annualTuitionINR: 110000,
        eligibility: 'NEB +2 with min 50% in any stream',
        minPercentageNEB: 50,
        scholarshipUpTo: 'Up to 40% based on +2 marks'
      },
      {
        id: 'cu-bca',
        name: 'Bachelor of Computer Applications (BCA)',
        degree: 'BCA',
        stream: 'Engineering & Tech',
        duration: '3 Years',
        annualTuitionINR: 105000,
        eligibility: 'NEB +2 with Mathematics/Computer, min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: '30% Academic Waiver'
      },
      {
        id: 'cu-bsc-nursing',
        name: 'B.Sc Nursing',
        degree: 'BSc Nursing',
        stream: 'Medicine & Health',
        duration: '4 Years',
        scholarshipUpTo: 'Merit Assistance'
      },
      {
        id: 'cu-diploma-cse',
        name: 'Diploma in Computer Science & Engineering (Polytechnic)',
        degree: 'Diploma',
        stream: 'Engineering & Tech',
        duration: '3 Years',
        annualTuitionINR: 75000,
        eligibility: 'Class 10 (SEE) with Mathematics & Science min 45%',
        minPercentageNEB: 45,
        scholarshipUpTo: '30% Special Polytechnic Scholarship'
      },
      {
        id: 'cu-diploma-mech',
        name: 'Diploma in Mechanical Engineering',
        degree: 'Diploma',
        stream: 'Engineering & Tech',
        duration: '3 Years',
        annualTuitionINR: 70000,
        eligibility: 'Class 10 (SEE) passed with min 45%',
        minPercentageNEB: 45,
        scholarshipUpTo: '25% Tuition Waiver'
      },
      {
        id: 'cu-mba',
        name: 'Master of Business Administration (MBA)',
        degree: 'MBA',
        stream: 'Management',
        duration: '2 Years',
        annualTuitionINR: 155000,
        eligibility: 'Graduation in any discipline with min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: 'Up to 40% CUCET Postgraduate Scholarship'
      },
      {
        id: 'cu-mca',
        name: 'Master of Computer Applications (MCA Cloud & DevOps)',
        degree: 'MCA',
        stream: 'Engineering & Tech',
        duration: '2 Years',
        annualTuitionINR: 120000,
        eligibility: 'BCA / B.Sc Computer Science / B.Tech with min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: '30% Merit Waiver'
      }
    ],
    hostelFeesAnnualINR: {
      nonAc: 62000,
      ac: 88000
    },
    messDetails: 'Dedicated North Indian mess with dal-bhat-tarkari daily options favored by Nepali students. Unlimited meal service.',
    facilities: [
      'Over 30 Industry-Sponsored Innovation Labs (IBM, Microsoft)',
      'Extensive Sports Grounds & Gymnasiums',
      'Free Wi-Fi across campus and hostel towers',
      'Direct Banking & ATM centers on campus',
      'Nepali Student Helpdesk & Festivals Celebration'
    ],
    placementStats: {
      averagePackageLPA: 7.2,
      highestPackageLPA: 54.75,
      highestDomesticPackageLPA: 54.75,
      highestInternationalPackageLPA: 170.0,
      highestDomesticPackageText: '₹54.75 LPA (Domestic)',
      highestInternationalPackageText: '₹1.70 Cr (International - US Global Offer)',
      topRecruiters: ['Wipro', 'Capgemini', 'IBM', 'Amazon', 'Cognizant', 'Flipkart'],
      placementRatePercent: 91
    },
    scholarshipsAvailable: [
      'CUCET Scholarship for International / Nepal Students (15% to 50%)',
      'COVID-19 Warriors & Single Girl Child concession'
    ],
    admissionDeadlines: {
      session: '2026 Batch Phase-1',
      deadlineDate: '2026-06-25',
      isOngoing: true
    },
    nepalSupport: {
      internationalDesk: true,
      nepaliStudentCount: 420,
      nepaliAssociation: 'Nepali Students Welfare Society CU',
      equivalenceSupport: true,
      borderPickupAvailable: true
    },
    isSampleData: true,
    dataSource: 'Chandigarh University International Relations 2026'
  },
  {
    id: 'uni-sharda-greaternoida',
    name: 'Sharda University',
    shortName: 'Sharda University',
    slug: 'sharda-university',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    established: 2009,
    type: 'Private University',
    nirfRanking: 86,
    naacGrade: 'A+',
    logoUrl: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=160&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1200&auto=format&fit=crop&q=80',
    campusSize: '63 Acres',
    officialWebsite: 'https://sharda.ac.in',
    verifiedStatus: true,
    verifiedDate: '2026-03-01',
    overview: 'Located in the Delhi NCR educational hub, Sharda University hosts one of the largest communities of Nepali students in India (>450 students). Offers special SAARC tuition waivers, multi-specialty 1200-bed on-campus Sharda Hospital for medical/nursing students, and seamless TU/AIU equivalence guidance.',
    courses: [
      {
        id: 'sharda-btech-cse',
        name: 'B.Tech in Computer Science & Engineering',
        degree: 'B.Tech',
        stream: 'Engineering & Tech',
        duration: '4 Years',
        annualTuitionINR: 175000,
        eligibility: 'NEB +2 Science (PCM) with minimum 55%',
        minPercentageNEB: 55,
        scholarshipUpTo: '20% to 50% SAARC Fee Waiver',
        seatsQuota: 'SAARC Dedicated Quota'
      },
      {
        id: 'sharda-bba',
        name: 'Bachelor of Business Administration (BBA - Global)',
        degree: 'BBA',
        stream: 'Management',
        duration: '3 Years',
        annualTuitionINR: 130000,
        eligibility: 'NEB +2 with min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: '25% SAARC Waiver'
      },
      {
        id: 'sharda-bsc-nursing',
        name: 'B.Sc Nursing (Sharda School of Nursing)',
        degree: 'BSc Nursing',
        stream: 'Medicine & Health',
        duration: '4 Years',
        annualTuitionINR: 165000,
        eligibility: 'NEB +2 Science (PCB) with min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: 'SAARC Special Concession'
      },
      {
        id: 'sharda-bpharm',
        name: 'Bachelor of Pharmacy (B.Pharm)',
        degree: 'B.Pharm',
        stream: 'Medicine & Health',
        duration: '4 Years',
        annualTuitionINR: 170000,
        eligibility: 'NEB +2 Science with min 50% in PCM/PCB',
        minPercentageNEB: 50,
        scholarshipUpTo: '20% SAARC Waiver'
      }
    ],
    hostelFeesAnnualINR: {
      nonAc: 75000,
      ac: 110000
    },
    messDetails: 'Specialized international mess with round-the-clock cafeteria, separate veg and non-veg sections.',
    facilities: [
      '1200-Bed Super Specialty Teaching Hospital',
      'Central Library with over 1.5 Lakh volumes',
      'Incubation Center for student startups',
      'Dedicated International Student Lounge',
      'Direct Delhi Metro connectivity to Knowledge Park II'
    ],
    placementStats: {
      averagePackageLPA: 6.8,
      highestPackageLPA: 45.0,
      highestDomesticPackageLPA: 45.0,
      highestInternationalPackageLPA: 100.0,
      highestDomesticPackageText: '₹45.00 LPA (Domestic)',
      highestInternationalPackageText: '₹1.00 Cr (International - Germany)',
      topRecruiters: ['Cognizant', 'HCL', 'Wipro', 'Tech Mahindra', 'Apollo Hospitals', 'Max Healthcare'],
      placementRatePercent: 88
    },
    scholarshipsAvailable: [
      'SAARC Special Merit Scholarship (20% to 50% waiver on tuition)',
      'Sports and Cultural Excellence Scholarship'
    ],
    admissionDeadlines: {
      session: 'Fall 2026 Intake',
      deadlineDate: '2026-07-20',
      isOngoing: true
    },
    nepalSupport: {
      internationalDesk: true,
      nepaliStudentCount: 460,
      nepaliAssociation: 'Nepali Students Association Sharda (NSAS)',
      equivalenceSupport: true,
      borderPickupAvailable: true
    },
    isSampleData: true,
    dataSource: 'Sharda Global Admissions Division 2026'
  },
  {
    id: 'uni-lpu-punjab',
    name: 'Lovely Professional University',
    shortName: 'LPU Punjab',
    slug: 'lovely-professional-university',
    city: 'Jalandhar',
    state: 'Punjab',
    established: 2005,
    type: 'Private University',
    nirfRanking: 45,
    naacGrade: 'A++',
    logoUrl: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=160&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=1200&auto=format&fit=crop&q=80',
    campusSize: '600+ Acres',
    officialWebsite: 'https://lpu.in',
    verifiedStatus: true,
    verifiedDate: '2026-02-28',
    overview: 'One of the largest single-campus universities in India, home to students from over 50 countries including an active population of 500+ students from Nepal. Features exceptional sports facilities, massive annual tech fests, and strong industry linkages.',
    courses: [
      {
        id: 'lpu-btech-cse',
        name: 'B.Tech in Computer Science & Engineering',
        degree: 'B.Tech',
        stream: 'Engineering & Tech',
        duration: '4 Years',
        annualTuitionINR: 180000,
        eligibility: 'NEB +2 Science (PCM) with min 55% or LPUNEST',
        minPercentageNEB: 55,
        scholarshipUpTo: 'Up to 40% LPUNEST Scholarship for Nepal',
        seatsQuota: 'International Quota'
      },
      {
        id: 'lpu-bba-mba',
        name: 'Integrated BBA - MBA',
        degree: 'BBA',
        stream: 'Management',
        duration: '4 Years',
        annualTuitionINR: 140000,
        eligibility: 'NEB +2 any stream min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: 'Up to 35% based on Board percentage'
      },
      {
        id: 'lpu-bsc-nursing',
        name: 'B.Sc Nursing',
        degree: 'BSc Nursing',
        stream: 'Medicine & Health',
        duration: '4 Years',
        annualTuitionINR: 145000,
        eligibility: 'NEB +2 Science (PCB) min 45%',
        minPercentageNEB: 45,
        scholarshipUpTo: '25% Academic Assistance'
      },
      {
        id: 'lpu-ballb',
        name: 'B.A. LL.B. (Honors)',
        degree: 'BA LLB',
        stream: 'Law & Humanities',
        duration: '5 Years',
        annualTuitionINR: 135000,
        eligibility: 'NEB +2 with min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: '30% Merit Waiver'
      }
    ],
    hostelFeesAnnualINR: {
      nonAc: 60000,
      ac: 85000
    },
    messDetails: 'Multiple mess halls providing North Indian, South Indian, and Nepali taste preferences. Student cooperative run mess also present.',
    facilities: [
      'Huge 600-acre residential campus with in-house shopping mall',
      'Indoor Olympic swimming pool & synthetic athletic track',
      'Hospital with round-the-clock emergency care',
      'High-speed Wi-Fi and automated laundry services',
      'Nepali Dashain and Tihar mega festivals organized on campus'
    ],
    placementStats: {
      averagePackageLPA: 7.0,
      highestPackageLPA: 64.0,
      topRecruiters: ['Google', 'Microsoft', 'Capgemini', 'Bosch', 'Infosys'],
      placementRatePercent: 90
    },
    scholarshipsAvailable: [
      'LPUNEST Nepal Scholarship Scheme (15% to 50% waiver)',
      'Need-based financial aid for underprivileged students'
    ],
    admissionDeadlines: {
      session: '2026-2027 Admissions',
      deadlineDate: '2026-07-31',
      isOngoing: true
    },
    nepalSupport: {
      internationalDesk: true,
      nepaliStudentCount: 520,
      nepaliAssociation: 'Nepali Students Association LPU',
      equivalenceSupport: true,
      borderPickupAvailable: true
    },
    isSampleData: true,
    dataSource: 'LPU International Division 2026'
  },
  {
    id: 'uni-srm-chennai',
    name: 'SRM Institute of Science and Technology',
    shortName: 'SRM Chennai',
    slug: 'srm-university',
    city: 'Kattankulathur',
    state: 'Tamil Nadu',
    established: 1985,
    type: 'Deemed University',
    nirfRanking: 18,
    naacGrade: 'A++',
    logoUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=160&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&auto=format&fit=crop&q=80',
    campusSize: '250 Acres',
    officialWebsite: 'https://srmist.edu.in',
    verifiedStatus: true,
    verifiedDate: '2026-03-08',
    overview: 'A top-ranked private deemed university with a sprawling main campus near Chennai. Popular for engineering, biotechnology, medicine, and management programs with an active cohort of international students from SAARC countries.',
    courses: [
      {
        id: 'srm-btech-cse',
        name: 'B.Tech Computer Science & Engineering',
        degree: 'B.Tech',
        stream: 'Engineering & Tech',
        duration: '4 Years',
        annualTuitionINR: 260000,
        eligibility: 'NEB +2 Science (PCM) with min 60%',
        minPercentageNEB: 60,
        scholarshipUpTo: 'SRM SAARC Merit Scheme (up to 30%)',
        seatsQuota: 'International Admissions Desk'
      },
      {
        id: 'srm-bba',
        name: 'Bachelor of Business Administration (BBA)',
        degree: 'BBA',
        stream: 'Management',
        duration: '3 Years',
        annualTuitionINR: 125000,
        eligibility: 'NEB +2 in any stream with min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: '20% Merit Waiver'
      },
      {
        id: 'srm-bpharm',
        name: 'Bachelor of Pharmacy (B.Pharm)',
        degree: 'B.Pharm',
        stream: 'Medicine & Health',
        duration: '4 Years',
        annualTuitionINR: 195000,
        eligibility: 'NEB +2 Science with min 50% in PCM/PCB',
        minPercentageNEB: 50,
        scholarshipUpTo: '25% SAARC Waiver'
      }
    ],
    hostelFeesAnnualINR: {
      nonAc: 72000,
      ac: 125000
    },
    messDetails: 'Wide selection of dietary cuisines including North Indian, South Indian, and special continental mess counters.',
    facilities: [
      'Hi-Tech Central Research Facility',
      'Over 200 Smart Interactive Classrooms',
      'On-Campus Railway Station (Kattankulathur)',
      '1500-Bed SRM Medical College Hospital',
      'Vibrant sports arenas and auditoriums'
    ],
    placementStats: {
      averagePackageLPA: 8.5,
      highestPackageLPA: 110.0,
      topRecruiters: ['Amazon', 'Microsoft', 'Barclays', 'Optum', 'TCS Digital'],
      placementRatePercent: 92
    },
    scholarshipsAvailable: [
      'SRM SAARC Students Scholarship (25-50%)',
      'Founder’s Merit Scholarship'
    ],
    admissionDeadlines: {
      session: '2026-2027 Admissions',
      deadlineDate: '2026-06-30',
      isOngoing: true
    },
    nepalSupport: {
      internationalDesk: true,
      nepaliStudentCount: 160,
      nepaliAssociation: 'SRM Nepali Students Brotherhood',
      equivalenceSupport: true,
      borderPickupAvailable: false
    },
    isSampleData: true,
    dataSource: 'SRM Directorate of International Relations 2026'
  },
  {
    id: 'uni-christ-bangalore',
    name: 'Christ (Deemed to be University)',
    shortName: 'Christ University',
    slug: 'christ-university-bangalore',
    city: 'Bengaluru',
    state: 'Karnataka',
    established: 1969,
    type: 'Deemed University',
    nirfRanking: 60,
    naacGrade: 'A+',
    logoUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=160&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=80',
    campusSize: '75 Acres (Main Campus)',
    officialWebsite: 'https://christuniversity.in',
    verifiedStatus: true,
    verifiedDate: '2026-03-02',
    overview: 'Centrally located in Bangalore, India’s Silicon Valley. Renowned for rigorous academics, high professionalism, exceptional commerce and management programs (BBA, B.Com, MBA), and strong industry internships.',
    courses: [
      {
        id: 'christ-bba',
        name: 'Bachelor of Business Administration (BBA Finance & IB)',
        degree: 'BBA',
        stream: 'Management',
        duration: '3 Years',
        annualTuitionINR: 230000,
        eligibility: 'NEB +2 in any discipline with min 60% aggregate',
        minPercentageNEB: 60,
        scholarshipUpTo: 'Merit-cum-means scholarship after 1st year',
        seatsQuota: 'International Admissions'
      },
      {
        id: 'christ-bca',
        name: 'Bachelor of Computer Applications (BCA)',
        degree: 'BCA',
        stream: 'Engineering & Tech',
        duration: '3 Years',
        annualTuitionINR: 165000,
        eligibility: 'NEB +2 with Mathematics/Computer, min 55%',
        minPercentageNEB: 55,
        scholarshipUpTo: 'Merit Scholarship'
      },
      {
        id: 'christ-ballb',
        name: 'B.A. LL.B. (Honors) - School of Law',
        degree: 'BA LLB',
        stream: 'Law & Humanities',
        duration: '5 Years',
        annualTuitionINR: 215000,
        eligibility: 'NEB +2 any stream with min 55%',
        minPercentageNEB: 55,
        scholarshipUpTo: 'Dean’s Honor List Scholarship'
      }
    ],
    hostelFeesAnnualINR: {
      nonAc: 65000,
      ac: 105000
    },
    messDetails: 'High-standard dining facilities, multiple cafeterias with South & North Indian, continental and vegetarian food.',
    facilities: [
      'State-of-the-art libraries with international research access',
      'Finance & Bloomberg Terminal Lab',
      'Moot Court Hall for Law Students',
      'Auditoriums and cultural spaces',
      'Dedicated counseling and international student cell'
    ],
    placementStats: {
      averagePackageLPA: 7.8,
      highestPackageLPA: 21.4,
      topRecruiters: ['EY', 'PwC', 'KPMG', 'Deloitte', 'DE Shaw', 'Target'],
      placementRatePercent: 91
    },
    scholarshipsAvailable: [
      'Alumni Association Need-cum-Merit Scholarship',
      'Bishop Jonas Thaliath Scholarship'
    ],
    admissionDeadlines: {
      session: 'Session 2026-2027',
      deadlineDate: '2026-05-30',
      isOngoing: true
    },
    nepalSupport: {
      internationalDesk: true,
      nepaliStudentCount: 95,
      nepaliAssociation: 'Nepali Students at Christ',
      equivalenceSupport: true,
      borderPickupAvailable: false
    },
    isSampleData: true,
    dataSource: 'Christ University Office of International Admissions 2026'
  },
  {
    id: 'uni-symbiosis-pune',
    name: 'Symbiosis International (Deemed University)',
    shortName: 'Symbiosis Pune',
    slug: 'symbiosis-international-pune',
    city: 'Pune',
    state: 'Maharashtra',
    established: 1971,
    type: 'Deemed University',
    nirfRanking: 32,
    naacGrade: 'A++',
    logoUrl: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=160&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&auto=format&fit=crop&q=80',
    campusSize: '300+ Acres (Lavale Campus)',
    officialWebsite: 'https://siu.edu.in',
    verifiedStatus: true,
    verifiedDate: '2026-03-04',
    overview: 'Motto: "Promoting International Understanding through Quality Education". Symbiosis was founded specifically as a home away from home for international students. Excellent destination for Nepali students pursuing Management, Law (SLS), Mass Communication, and Computer Studies.',
    courses: [
      {
        id: 'symbiosis-bba',
        name: 'Bachelor of Business Administration (SCMS Pune)',
        degree: 'BBA',
        stream: 'Management',
        duration: '3 Years',
        annualTuitionINR: 340000,
        eligibility: 'NEB +2 in any stream with min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: 'SCIE International Student Scholarship',
        seatsQuota: 'International Student Category (SCIE)'
      },
      {
        id: 'symbiosis-bca',
        name: 'Bachelor of Computer Applications (SICSR Pune)',
        degree: 'BCA',
        stream: 'Engineering & Tech',
        duration: '3 Years',
        annualTuitionINR: 195000,
        eligibility: 'NEB +2 in any stream with min 50%',
        minPercentageNEB: 50,
        scholarshipUpTo: 'Merit-based fee concession'
      },
      {
        id: 'symbiosis-ballb',
        name: 'B.A. LL.B. (Honours) - Symbiosis Law School',
        degree: 'BA LLB',
        stream: 'Law & Humanities',
        duration: '5 Years',
        annualTuitionINR: 395000,
        eligibility: 'NEB +2 with min 50% aggregate',
        minPercentageNEB: 50,
        scholarshipUpTo: 'Ram Jethmalani Merit Scholarship'
      }
    ],
    hostelFeesAnnualINR: {
      nonAc: 95000,
      ac: 155000
    },
    messDetails: 'High-grade multi-cuisine food courts in Lavale and Viman Nagar campuses with healthy organic meal options.',
    facilities: [
      'Symbiosis Centre for International Education (SCIE) dedicated building',
      'Modern digital libraries and research centres',
      'Lavale hilltop campus amphitheatre and wellness center',
      'Gym, swimming pool and health clinics',
      'Regular International Food Festivals and Nepali New Year celebrations'
    ],
    placementStats: {
      averagePackageLPA: 9.8,
      highestPackageLPA: 36.5,
      topRecruiters: ['Deloitte', 'Barclays', 'Credit Suisse', 'Morgan Stanley', 'Amazon'],
      placementRatePercent: 93
    },
    scholarshipsAvailable: [
      'Symbiosis Centre for International Education (SCIE) Scholarship',
      'University Sports and Academic Scholarships'
    ],
    admissionDeadlines: {
      session: 'Academic Year 2026-27',
      deadlineDate: '2026-06-15',
      isOngoing: true
    },
    nepalSupport: {
      internationalDesk: true,
      nepaliStudentCount: 130,
      nepaliAssociation: 'Symbiosis Nepali Students Council',
      equivalenceSupport: true,
      borderPickupAvailable: false
    },
    isSampleData: true,
    dataSource: 'Symbiosis Centre for International Education 2026'
  }
];

export const INITIAL_SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'sch-compex-embassy',
    title: 'COMPEX Scholarship Scheme 2026',
    provider: 'Embassy of India, Kathmandu (Education Wing)',
    type: 'Embassy of India Scheme',
    coverage: 'Full Tuition + Living + Stipend',
    fundingAmount: '100% Tuition + Monthly Stipend (₹6,000 - ₹8,000/mo) + Hostel Allowance',
    eligibleNationalities: ['Nepali Citizens Only'],
    eligibleCourses: ['B.Tech / B.E', 'MBBS / BDS', 'B.Sc Agriculture', 'B.Pharm', 'B.Sc Forestry / Dairy Tech', 'B.V.Sc'],
    eligibilityCriteria: [
      'Must be a bona fide Nepali citizen with valid citizenship or passport.',
      'Completed Class 12 / NEB (Science stream) with minimum 60% aggregate in Physics, Chemistry & Mathematics/Biology.',
      'Must appear and qualify for the competitive COMPEX Examination conducted by Embassy of India in Kathmandu, Pokhara, Birgunj, or Biratnagar.',
      'Age between 17 and 22 years at time of admission.'
    ],
    requiredDocuments: [
      'Class 10 (SEE) Marksheet and Character Certificate',
      'Class 12 (NEB) Transcript and Provisional Certificate',
      'Nepali Citizenship Certificate (or Valid Nepali Passport)',
      'Passport size photographs in specified format',
      'Embassy Online Application Form printout'
    ],
    applicationOpeningDate: '2026-05-15',
    applicationClosingDate: '2026-06-30',
    officialLink: 'https://www.indembkathmandu.gov.in',
    status: 'Upcoming',
    verifiedDate: '2026-03-01',
    description: 'The most prestigious and sought-after scholarship for Nepali students pursuing undergraduate professional degrees in top Indian government institutions, IITs, NITs, and central medical colleges. Covers full tuition, hostel charges, and monthly pocket allowance.',
    isSampleData: true,
    officialSource: 'Embassy of India, Kathmandu Official Notification 2026'
  },
  {
    id: 'sch-iccr-general',
    title: 'ICCR Scholarship Scheme (Nepal Desk)',
    provider: 'Indian Council for Cultural Relations (ICCR), Govt. of India',
    type: 'Indian Government (ICCR)',
    coverage: 'Full Tuition + Living + Stipend',
    fundingAmount: '100% Tuition Waiver + Monthly Living Allowance (₹7,500 - ₹12,000) + Contingent Grant',
    eligibleNationalities: ['Nepali Citizens'],
    eligibleCourses: ['B.Tech', 'BBA', 'BCA', 'B.Sc Sciences', 'B.A / B.Com', 'M.Tech', 'MBA', 'PhD Programs'],
    eligibilityCriteria: [
      'Nepali citizen with valid passport/citizenship certificate.',
      'Minimum 60% marks in NEB +2 for Bachelor courses, or 55% in Bachelor for Master courses.',
      'Sound physical health (medical fitness certificate required).',
      'Proficiency in English (tested via brief essay on the A2A ICCR portal).'
    ],
    requiredDocuments: [
      'Academic transcripts of all completed qualifications (SEE & +2)',
      'Valid Nepali Passport',
      'Medical fitness certificate certified by authorized physician',
      'Letter of Recommendation / Reference letter from school/college principal',
      'Brief 500-word Statement of Purpose (SOP)'
    ],
    applicationOpeningDate: '2026-02-10',
    applicationClosingDate: '2026-04-30',
    officialLink: 'https://a2ascholarships.iccr.gov.in',
    status: 'Open',
    verifiedDate: '2026-02-15',
    description: 'Offered by the Ministry of External Affairs, India through ICCR. Thousands of Nepali scholars have completed undergraduate, postgraduate and doctoral research in premier Indian central and state universities under this flagship friendship initiative.',
    isSampleData: true,
    officialSource: 'ICCR A2A Portal 2026 Bulletin'
  },
  {
    id: 'sch-golden-jubilee',
    title: 'Golden Jubilee Scholarship Scheme',
    provider: 'Government of India (Embassy of India, Kathmandu)',
    type: 'Embassy of India Scheme',
    coverage: 'Fixed Grant / Allowance',
    fundingAmount: 'Rs. 4,000 to Rs. 6,000 per month (NPR) disbursed directly to student bank account',
    eligibleNationalities: ['Nepali Citizens'],
    eligibleCourses: ['MBBS / BDS', 'B.E / B.Tech', 'General Degree Courses (BBA, BCA, BSc, BA)'],
    eligibilityCriteria: [
      'Regular full-time student studying in 1st year of Bachelor degree in India or Nepal.',
      'Secured at least 70% marks in Class 12 / NEB (for MBBS/BE) or 60% (for general degrees).',
      'Family annual income less than NPR 2,00,000 per annum (income certificate verified by CDO / local municipality).'
    ],
    requiredDocuments: [
      'Citizenship certificate of student and father/mother',
      'Income certificate from local municipality / ward office',
      'College Bonafide student letter confirming 1st year enrollment',
      'Class 10 and 12 marksheets and character certificates'
    ],
    applicationOpeningDate: '2026-10-01',
    applicationClosingDate: '2026-11-30',
    officialLink: 'https://www.indembkathmandu.gov.in',
    status: 'Upcoming',
    verifiedDate: '2026-01-20',
    description: 'Initiated to celebrate 50 years of India-Nepal economic cooperation. Provides financial stipend grants to 200 deserving and meritorious Nepali students from all 7 provinces of Nepal every year.',
    isSampleData: true,
    officialSource: 'Indian Embassy Kathmandu Education Notice'
  },
  {
    id: 'sch-sharda-saarc',
    title: 'Sharda University SAARC Special Scholarship',
    provider: 'Sharda University International Division',
    type: 'University SAARC Merit',
    coverage: '25-50% Tuition Waiver',
    fundingAmount: '20% to 50% deduction on annual tuition fee across all 4 years of study',
    eligibleNationalities: ['Nepal', 'Bhutan', 'Bangladesh', 'Sri Lanka'],
    eligibleCourses: ['B.Tech CSE/AI', 'BBA', 'BCA', 'B.Sc Nursing', 'B.Pharm', 'Biotechnology', 'MBA'],
    eligibilityCriteria: [
      'Nepali citizen with NEB +2 marksheet.',
      'Tier 1 (50% waiver): NEB aggregate 85% or above.',
      'Tier 2 (30% waiver): NEB aggregate 75% to 84.9%.',
      'Tier 3 (20% waiver): NEB aggregate 60% to 74.9%.'
    ],
    requiredDocuments: [
      'Class 10 (SEE) & Class 12 (NEB) Transcripts',
      'Citizenship certificate copy',
      'UniSathi Verified Application Registration'
    ],
    applicationOpeningDate: '2026-01-15',
    applicationClosingDate: '2026-08-15',
    officialLink: 'https://sharda.ac.in/international-scholarships',
    status: 'Open',
    verifiedDate: '2026-03-01',
    description: 'Guaranteed automatic SAARC tuition fee concession applied directly on the annual fee voucher for verified applicants from Nepal throughout the entire normal duration of the academic course.',
    isSampleData: true,
    officialSource: 'Sharda University International Prospectus 2026'
  },
  {
    id: 'sch-cu-cucet-nepal',
    title: 'Chandigarh University CUCET Nepal Merit Award',
    provider: 'Chandigarh University',
    type: 'University SAARC Merit',
    coverage: '25-50% Tuition Waiver',
    fundingAmount: 'Up to 50% tuition waiver based on CUCET online assessment',
    eligibleNationalities: ['Nepali Citizens'],
    eligibleCourses: ['All Engineering', 'BBA/MBA', 'BCA', 'B.Sc Nursing', 'Hotel Management'],
    eligibilityCriteria: [
      'Appearance in free online CUCET test or direct +2 score verification.',
      'Above 90% in +2: 50% scholarship.',
      '80% - 90% in +2: 40% scholarship.',
      '70% - 79.9% in +2: 30% scholarship.'
    ],
    requiredDocuments: [
      '+2 Marksheet or Internet Copy of Result',
      'Nepali Citizenship or Passport'
    ],
    applicationOpeningDate: '2026-01-01',
    applicationClosingDate: '2026-07-31',
    officialLink: 'https://cuchd.in/scholarships',
    status: 'Open',
    verifiedDate: '2026-03-05',
    description: 'Special quota reserved for students from Nepal with transparent slabs tied to class 12 performance or online aptitude evaluation.',
    isSampleData: true,
    officialSource: 'CU International Admissions Board 2026'
  }
];

export const INITIAL_MENTORS: SeniorMentor[] = [
  {
    id: 'mentor-1',
    name: 'Aarav Sharma',
    fromCityNepal: 'Pokhara, Kaski',
    currentUniversity: 'Vellore Institute of Technology (VIT Vellore)',
    universityId: 'uni-vit-vellore',
    course: 'B.Tech Computer Science & Engineering',
    yearOfStudy: '3rd Year',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    verifiedBadge: true,
    languages: ['Nepali', 'English', 'Hindi'],
    helpfulAnswersCount: 42,
    about: 'Namaste! I joined VIT from SOS Hermann Gmeiner School Pokhara. Happy to help junior sathi with hostel selection, math prerequisites, and food adjustments.',
    contactConsentGiven: true
  },
  {
    id: 'mentor-2',
    name: 'Pooja Thapa',
    fromCityNepal: 'Kathmandu (Baneshwor)',
    currentUniversity: 'Manipal Academy of Higher Education (MAHE)',
    universityId: 'uni-mahe-manipal',
    course: 'B.Sc Nursing',
    yearOfStudy: 'Final Year (4th Year)',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    verifiedBadge: true,
    languages: ['Nepali', 'Newari', 'English', 'Hindi'],
    helpfulAnswersCount: 56,
    about: 'Representing Manipal Nepali Society. Can guide about clinical postings, hospital environment in Manipal, and TU equivalence procedure after graduation.',
    contactConsentGiven: true
  },
  {
    id: 'mentor-3',
    name: 'Bibek Adhikari',
    fromCityNepal: 'Biratnagar, Morang',
    currentUniversity: 'Chandigarh University (CU)',
    universityId: 'uni-chandigarh-cu',
    course: 'B.Tech Artificial Intelligence',
    yearOfStudy: '2nd Year',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    verifiedBadge: true,
    languages: ['Nepali', 'Bhojpuri', 'Hindi', 'English'],
    helpfulAnswersCount: 38,
    about: 'I travelled by train from Jogbani/Biratnagar straight to Ambala/Chandigarh. Can help you with travel routes, budget planning, and CUCET scholarship tricks!',
    contactConsentGiven: true
  },
  {
    id: 'mentor-4',
    name: 'Anusha Shrestha',
    fromCityNepal: 'Chitwan (Bharatpur)',
    currentUniversity: 'Sharda University',
    universityId: 'uni-sharda-greaternoida',
    course: 'BBA Global Business',
    yearOfStudy: '3rd Year',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
    verifiedBadge: true,
    languages: ['Nepali', 'English', 'Hindi'],
    helpfulAnswersCount: 29,
    about: 'General Secretary of NSAS (Nepali Students Association at Sharda). Reach out for metro access, hostel safety, SAARC fee waiver confirmation, and Dashain leaves!',
    contactConsentGiven: true
  },
  {
    id: 'mentor-5',
    name: 'Rohan Poudel',
    fromCityNepal: 'Lalitpur (Patan)',
    currentUniversity: 'Christ (Deemed to be University) Bangalore',
    universityId: 'uni-christ-bangalore',
    course: 'BCA (Computer Applications)',
    yearOfStudy: 'Final Year',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    verifiedBadge: true,
    languages: ['Nepali', 'English', 'Hindi'],
    helpfulAnswersCount: 31,
    about: 'Studying in the heart of Bengaluru. Happy to guide on Bangalore life, PG vs hostel choices, tech internships, and tech meetups in the city.',
    contactConsentGiven: true
  }
];

export const INITIAL_COMMUNITY_QA: QuestionAnswer[] = [
  {
    id: 'qa-1',
    question: 'Do Nepali students require a student visa to study in Indian universities?',
    category: 'Admission & Visas',
    askedBy: 'Suman K. (Kathmandu)',
    askedDate: '2026-03-08',
    answers: [
      {
        id: 'ans-1',
        mentorName: 'Aarav Sharma',
        mentorUni: 'VIT Vellore',
        mentorFrom: 'Pokhara',
        answerText: 'No student visa is needed! Under the 1950 Indo-Nepal Friendship Treaty, Nepali citizens have full freedom to travel, live, and study in India without a visa. You only need your original Nepali Citizenship Certificate or valid Nepali Passport as proof of nationality when registering at the university.',
        answeredDate: '2026-03-09',
        isVerifiedStudent: true,
        upvotes: 48
      }
    ]
  },
  {
    id: 'qa-2',
    question: 'How do we get Tribhuvan University (TU) equivalence for an Indian B.Tech / MBBS / BBA degree when returning to Nepal?',
    category: 'NEB Equivalence',
    askedBy: 'Priyanka B. (Butwal)',
    askedDate: '2026-03-04',
    answers: [
      {
        id: 'ans-2',
        mentorName: 'Pooja Thapa',
        mentorUni: 'MAHE Manipal',
        mentorFrom: 'Kathmandu',
        answerText: 'TU Curriculum Development Centre (CDC) at Kirtipur provides equivalence for UGC and AICTE recognized Indian universities. Ensure your chosen Indian university is NAAC accredited and UGC recognized (all universities listed on UniSathi are verified for this). After graduation, submit your transcript, migration certificate, and provisional certificate to TU CDC.',
        answeredDate: '2026-03-05',
        isVerifiedStudent: true,
        upvotes: 39
      }
    ]
  },
  {
    id: 'qa-3',
    question: 'How can parents send money from Nepal to India for college fees and monthly pocket money?',
    category: 'Fees & Scholarships',
    askedBy: 'Dipesh M. (Dharan)',
    askedDate: '2026-02-26',
    answers: [
      {
        id: 'ans-3',
        mentorName: 'Bibek Adhikari',
        mentorUni: 'Chandigarh University',
        mentorFrom: 'Biratnagar',
        answerText: 'For tuition fees: Parents can pay directly through any Nepali commercial bank (e.g. Nabil, Nepal SBI, Global IME) via Swift or Indo-Nepal remittance against your official college Admission Offer Letter. For monthly expenses: Open an Indian bank account (SBI/HDFC on campus using Nepali passport/citizenship) or use an SCT/NPR debit card directly at Indian ATMs (withdraws in INR seamlessly at official 1.60 rate!).',
        answeredDate: '2026-02-27',
        isVerifiedStudent: true,
        upvotes: 52
      }
    ]
  },
  {
    id: 'qa-4',
    question: 'How is the food in hostels? Are Nepali dishes like dal-bhat-tarkari available?',
    category: 'Food & Culture',
    askedBy: 'Archana S. (Hetauda)',
    askedDate: '2026-03-01',
    answers: [
      {
        id: 'ans-4',
        mentorName: 'Anusha Shrestha',
        mentorUni: 'Sharda University',
        mentorFrom: 'Chitwan',
        answerText: 'In North Indian universities (Delhi NCR, Punjab), the mess food is 90% identical to Nepali food—steamed rice, roti, seasonal sabzi, dal, curd, and paneer. South Indian campuses (VIT, Manipal) have dedicated North Indian mess counters where rice and roti are served every meal. Plus, near campus there are Nepali cafes run by fellow Nepalis!',
        answeredDate: '2026-03-02',
        isVerifiedStudent: true,
        upvotes: 34
      }
    ]
  }
];

export const INITIAL_USER: UserAccount = {
  id: 'usr-demo-nepali',
  name: 'Kshitiz Bhandari',
  email: 'kshitiz.bhandari@gmail.com',
  phone: '+977 9841234567',
  role: 'student',
  cityInNepal: 'Kathmandu',
  currentEducation: 'NEB +2 Science (Class 12 - 2026 Batch)',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  savedUniversityIds: ['uni-vit-vellore', 'uni-chandigarh-cu'],
  savedScholarshipIds: ['sch-compex-embassy', 'sch-sharda-saarc'],
  compareListIds: ['uni-vit-vellore', 'uni-chandigarh-cu', 'uni-sharda-greaternoida'],
  savedMatchProfile: {
    studentName: 'Kshitiz Bhandari',
    nationality: 'Nepali',
    currentQualification: 'NEB +2 Science',
    percentage: 76.5,
    preferredDegree: 'B.Tech',
    preferredStream: 'Engineering & Tech',
    preferredStates: ['Tamil Nadu', 'Punjab', 'Uttar Pradesh'],
    annualTuitionBudgetINR: 200000,
    hostelPreference: 'Non-AC',
    englishTestStatus: 'None / Not Appeared',
    scholarshipNeed: 'High Priority',
    careerInterests: ['Computer Science', 'Artificial Intelligence', 'Software Development']
  },
  inquiries: [
    {
      id: 'inq-2026-001',
      userId: 'usr-demo-nepali',
      studentName: 'Kshitiz Bhandari',
      studentEmail: 'kshitiz.bhandari@gmail.com',
      studentPhone: '+977 9841234567',
      permanentAddressNepal: 'Ward 4, Baluwatar, Kathmandu, Bagmati Province',
      selectedUniversityId: 'uni-vit-vellore',
      selectedUniversityName: 'Vellore Institute of Technology (VIT)',
      selectedCourseId: 'vit-btech-cse',
      selectedCourseName: 'B.Tech in Computer Science & Engineering',
      currentQualification: 'NEB +2 Science (PCM)',
      marksPercentage: 76.5,
      status: 'Documents Under Review',
      counselorNotes: 'Counselor Ankit has checked your SEE marksheet and confirmed eligibility for the 25% SAARC Merit slab. Waiting on final migration certificate upload.',
      documents: [
        { id: 'doc-see', name: 'SEE / Class 10 Marksheet', description: 'Certified copy of SEE marksheet', required: true, status: 'Verified', fileName: 'Kshitiz_SEE_Marksheet.pdf', fileSize: '1.2 MB', uploadedAt: '2026-03-01' },
        { id: 'doc-12-trans', name: 'Class 12 (NEB) Transcript', description: 'Transcript showing PCM marks', required: true, status: 'Uploaded', fileName: 'Kshitiz_NEB_Grade12_Transcript.pdf', fileSize: '2.1 MB', uploadedAt: '2026-03-02' },
        { id: 'doc-cit', name: 'Nepali Citizenship Certificate', description: 'Front & back scan of Nagarikta', required: true, status: 'Verified', fileName: 'Citizenship_Card_Scan.pdf', fileSize: '980 KB', uploadedAt: '2026-03-01' },
        { id: 'doc-photo', name: 'Passport Size Photo (White Background)', description: 'Recent color photograph', required: true, status: 'Uploaded', fileName: 'PP_Photo_Kshitiz.jpg', fileSize: '450 KB', uploadedAt: '2026-03-02' },
        { id: 'doc-migr', name: 'NEB Migration Certificate', description: 'Required for official admission registration', required: true, status: 'Not Uploaded' }
      ],
      missingDocumentsCount: 1,
      createdAt: '2026-03-01T10:30:00Z',
      updatedAt: '2026-03-12T14:15:00Z',
      consentGiven: true
    }
  ],
  isVerified: true
};
