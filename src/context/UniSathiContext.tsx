import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  University, 
  Scholarship, 
  SeniorMentor, 
  QuestionAnswer, 
  UserAccount, 
  AdmissionInquiry, 
  UniMatchProfile,
  UniversityCourse
} from '../types/index.ts';
import { 
  INITIAL_UNIVERSITIES, 
  INITIAL_SCHOLARSHIPS, 
  INITIAL_MENTORS, 
  INITIAL_COMMUNITY_QA, 
  INITIAL_USER 
} from '../data/mockData.ts';

export type NavigationTab = 
  | 'home' 
  | 'universities' 
  | 'compare' 
  | 'scholarships' 
  | 'unimatch' 
  | 'connect' 
  | 'admission' 
  | 'dashboard' 
  | 'admin';

interface UniSathiContextType {
  universities: University[];
  scholarships: Scholarship[];
  mentors: SeniorMentor[];
  questions: QuestionAnswer[];
  currency: 'INR' | 'NPR';
  setCurrency: (c: 'INR' | 'NPR') => void;
  currentUser: UserAccount | null;
  setCurrentUser: React.Dispatch<React.SetStateAction<UserAccount | null>>;
  isAdmin: boolean;
  toggleAdminMode: () => void;
  compareList: string[];
  addToCompare: (id: string) => boolean;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  savedUniversities: string[];
  toggleSaveUniversity: (id: string) => void;
  savedScholarships: string[];
  toggleSaveScholarship: (id: string) => void;
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  selectedUniForModal: University | null;
  setSelectedUniForModal: (u: University | null) => void;
  selectedScholarshipForModal: Scholarship | null;
  setSelectedScholarshipForModal: (s: Scholarship | null) => void;
  inquiryPreselected: { uni: University | null; course: UniversityCourse | null };
  startAdmissionInquiry: (uni?: University, course?: UniversityCourse) => void;
  submitInquiry: (inquiry: Omit<AdmissionInquiry, 'id' | 'createdAt' | 'updatedAt' | 'missingDocumentsCount'>) => void;
  updateInquiryStatus: (inquiryId: string, status: any, notes?: string) => void;
  uploadDocumentToInquiry: (inquiryId: string, docId: string, fileData: { fileName: string; fileSize: string }) => void;
  saveUniMatchProfile: (profile: UniMatchProfile) => void;
  addUniversity: (uni: University) => void;
  updateUniversity: (uni: University) => void;
  deleteUniversity: (id: string) => void;
  addScholarship: (sch: Scholarship) => void;
  updateScholarship: (sch: Scholarship) => void;
  deleteScholarship: (id: string) => void;
  addQuestion: (question: string, category: any, askedBy: string) => void;
  addAnswer: (questionId: string, answerText: string, mentorName?: string) => void;
  resetToSampleData: () => void;
  allInquiries: AdmissionInquiry[];
}

const UniSathiContext = createContext<UniSathiContextType | undefined>(undefined);

const STORAGE_KEYS = {
  UNIVERSITIES: 'unisathi_universities_v1',
  SCHOLARSHIPS: 'unisathi_scholarships_v1',
  MENTORS: 'unisathi_mentors_v1',
  QUESTIONS: 'unisathi_questions_v1',
  USER: 'unisathi_user_v1',
  CURRENCY: 'unisathi_currency_v1',
  COMPARE: 'unisathi_compare_v1',
  ALL_INQUIRIES: 'unisathi_all_inquiries_v1'
};

export const UniSathiProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load from localStorage or defaults
  const [universities, setUniversities] = useState<University[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.UNIVERSITIES);
    return saved ? JSON.parse(saved) : INITIAL_UNIVERSITIES;
  });

  const [scholarships, setScholarships] = useState<Scholarship[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SCHOLARSHIPS);
    return saved ? JSON.parse(saved) : INITIAL_SCHOLARSHIPS;
  });

  const [mentors, setMentors] = useState<SeniorMentor[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MENTORS);
    return saved ? JSON.parse(saved) : INITIAL_MENTORS;
  });

  const [questions, setQuestions] = useState<QuestionAnswer[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
    return saved ? JSON.parse(saved) : INITIAL_COMMUNITY_QA;
  });

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [allInquiries, setAllInquiries] = useState<AdmissionInquiry[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ALL_INQUIRIES);
    return saved ? JSON.parse(saved) : INITIAL_USER.inquiries;
  });

  const [currency, setCurrency] = useState<'INR' | 'NPR'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENCY);
    return saved === 'NPR' ? 'NPR' : 'INR';
  });

  const [compareList, setCompareList] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COMPARE);
    return saved ? JSON.parse(saved) : ['uni-vit-vellore', 'uni-chandigarh-cu'];
  });

  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [selectedUniForModal, setSelectedUniForModal] = useState<University | null>(null);
  const [selectedScholarshipForModal, setSelectedScholarshipForModal] = useState<Scholarship | null>(null);

  const [inquiryPreselected, setInquiryPreselected] = useState<{
    uni: University | null;
    course: UniversityCourse | null;
  }>({ uni: null, course: null });

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.UNIVERSITIES, JSON.stringify(universities));
  }, [universities]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SCHOLARSHIPS, JSON.stringify(scholarships));
  }, [scholarships]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MENTORS, JSON.stringify(mentors));
  }, [mentors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
  }, [questions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENCY, currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(compareList));
  }, [compareList]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ALL_INQUIRIES, JSON.stringify(allInquiries));
  }, [allInquiries]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
    }
  }, [currentUser]);

  // Admin switch
  const isAdmin = currentUser?.role === 'admin';
  const toggleAdminMode = () => {
    if (isAdmin) {
      setCurrentUser(prev => prev ? { ...prev, role: 'student' } : INITIAL_USER);
    } else {
      setCurrentUser(prev => prev ? { ...prev, role: 'admin' } : {
        id: 'usr-admin-1',
        name: 'UniSathi Central Staff',
        email: 'admin@unisathi.com',
        phone: '+977 1 4412345',
        role: 'admin',
        savedUniversityIds: [],
        savedScholarshipIds: [],
        compareListIds: [],
        inquiries: [],
        isVerified: true
      });
      setActiveTab('admin');
    }
  };

  // Compare functions
  const addToCompare = (id: string): boolean => {
    if (compareList.includes(id)) {
      return false;
    }
    if (compareList.length >= 3) {
      // Limit to 3 for clean side-by-side comparison
      return false;
    }
    setCompareList(prev => [...prev, id]);
    return true;
  };

  const removeFromCompare = (id: string) => {
    setCompareList(prev => prev.filter(item => item !== id));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  // Save / Bookmark
  const savedUniversities = currentUser?.savedUniversityIds || [];
  const toggleSaveUniversity = (id: string) => {
    if (!currentUser) return;
    const exists = savedUniversities.includes(id);
    const updated = exists 
      ? savedUniversities.filter(item => item !== id)
      : [...savedUniversities, id];
    setCurrentUser({
      ...currentUser,
      savedUniversityIds: updated
    });
  };

  const savedScholarships = currentUser?.savedScholarshipIds || [];
  const toggleSaveScholarship = (id: string) => {
    if (!currentUser) return;
    const exists = savedScholarships.includes(id);
    const updated = exists 
      ? savedScholarships.filter(item => item !== id)
      : [...savedScholarships, id];
    setCurrentUser({
      ...currentUser,
      savedScholarshipIds: updated
    });
  };

  // Admission inquiry
  const startAdmissionInquiry = (uni?: University, course?: UniversityCourse) => {
    setInquiryPreselected({
      uni: uni || null,
      course: course || null
    });
    setSelectedUniForModal(null);
    setActiveTab('admission');
  };

  const submitInquiry = (inquiryData: Omit<AdmissionInquiry, 'id' | 'createdAt' | 'updatedAt' | 'missingDocumentsCount'>) => {
    const newId = `inq-${Date.now().toString().slice(-6)}`;
    const missingCount = inquiryData.documents.filter(d => d.required && d.status !== 'Uploaded' && d.status !== 'Verified').length;
    const newInquiry: AdmissionInquiry = {
      ...inquiryData,
      id: newId,
      missingDocumentsCount: missingCount,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setAllInquiries(prev => [newInquiry, ...prev]);

    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        inquiries: [newInquiry, ...currentUser.inquiries]
      });
    }
  };

  const updateInquiryStatus = (inquiryId: string, status: any, notes?: string) => {
    const updater = (inq: AdmissionInquiry) => {
      if (inq.id === inquiryId) {
        return {
          ...inq,
          status,
          counselorNotes: notes !== undefined ? notes : inq.counselorNotes,
          updatedAt: new Date().toISOString()
        };
      }
      return inq;
    };

    setAllInquiries(prev => prev.map(updater));
    if (currentUser) {
      setCurrentUser(prev => prev ? {
        ...prev,
        inquiries: prev.inquiries.map(updater)
      } : null);
    }
  };

  const uploadDocumentToInquiry = (inquiryId: string, docId: string, fileData: { fileName: string; fileSize: string }) => {
    const updater = (inq: AdmissionInquiry) => {
      if (inq.id === inquiryId) {
        const updatedDocs = inq.documents.map(d => {
          if (d.id === docId) {
            return {
              ...d,
              status: 'Uploaded' as const,
              fileName: fileData.fileName,
              fileSize: fileData.fileSize,
              uploadedAt: new Date().toLocaleDateString('en-GB')
            };
          }
          return d;
        });
        const missingCount = updatedDocs.filter(d => d.required && d.status !== 'Uploaded' && d.status !== 'Verified').length;
        return {
          ...inq,
          documents: updatedDocs,
          missingDocumentsCount: missingCount,
          updatedAt: new Date().toISOString()
        };
      }
      return inq;
    };

    setAllInquiries(prev => prev.map(updater));
    if (currentUser) {
      setCurrentUser(prev => prev ? {
        ...prev,
        inquiries: prev.inquiries.map(updater)
      } : null);
    }
  };

  const saveUniMatchProfile = (profile: UniMatchProfile) => {
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        savedMatchProfile: profile
      });
    }
  };

  // Admin CRUD for universities
  const addUniversity = (uni: University) => {
    setUniversities(prev => [uni, ...prev]);
  };

  const updateUniversity = (uni: University) => {
    setUniversities(prev => prev.map(item => item.id === uni.id ? uni : item));
  };

  const deleteUniversity = (id: string) => {
    setUniversities(prev => prev.filter(item => item.id !== id));
    setCompareList(prev => prev.filter(item => item !== id));
  };

  // Admin CRUD for scholarships
  const addScholarship = (sch: Scholarship) => {
    setScholarships(prev => [sch, ...prev]);
  };

  const updateScholarship = (sch: Scholarship) => {
    setScholarships(prev => prev.map(item => item.id === sch.id ? sch : item));
  };

  const deleteScholarship = (id: string) => {
    setScholarships(prev => prev.filter(item => item.id !== id));
  };

  // Q&A
  const addQuestion = (question: string, category: any, askedBy: string) => {
    const newQ: QuestionAnswer = {
      id: `qa-${Date.now()}`,
      question,
      category,
      askedBy: askedBy || 'Nepali Student',
      askedDate: new Date().toISOString().split('T')[0],
      answers: []
    };
    setQuestions(prev => [newQ, ...prev]);
  };

  const addAnswer = (questionId: string, answerText: string, mentorName: string = 'Senior Mentor') => {
    setQuestions(prev => prev.map(q => {
      if (q.id === questionId) {
        return {
          ...q,
          answers: [
            ...q.answers,
            {
              id: `ans-${Date.now()}`,
              mentorName,
              mentorUni: 'Indian University (Alumni)',
              mentorFrom: 'Nepal',
              answerText,
              answeredDate: new Date().toISOString().split('T')[0],
              isVerifiedStudent: true,
              upvotes: 1
            }
          ]
        };
      }
      return q;
    }));
  };

  const resetToSampleData = () => {
    setUniversities(INITIAL_UNIVERSITIES);
    setScholarships(INITIAL_SCHOLARSHIPS);
    setMentors(INITIAL_MENTORS);
    setQuestions(INITIAL_COMMUNITY_QA);
    setAllInquiries(INITIAL_USER.inquiries);
    setCompareList(['uni-vit-vellore', 'uni-chandigarh-cu']);
    localStorage.removeItem(STORAGE_KEYS.UNIVERSITIES);
    localStorage.removeItem(STORAGE_KEYS.SCHOLARSHIPS);
    localStorage.removeItem(STORAGE_KEYS.MENTORS);
    localStorage.removeItem(STORAGE_KEYS.QUESTIONS);
    localStorage.removeItem(STORAGE_KEYS.ALL_INQUIRIES);
  };

  return (
    <UniSathiContext.Provider
      value={{
        universities,
        scholarships,
        mentors,
        questions,
        currency,
        setCurrency,
        currentUser,
        setCurrentUser,
        isAdmin,
        toggleAdminMode,
        compareList,
        addToCompare,
        removeFromCompare,
        clearCompare,
        savedUniversities,
        toggleSaveUniversity,
        savedScholarships,
        toggleSaveScholarship,
        activeTab,
        setActiveTab,
        selectedUniForModal,
        setSelectedUniForModal,
        selectedScholarshipForModal,
        setSelectedScholarshipForModal,
        inquiryPreselected,
        startAdmissionInquiry,
        submitInquiry,
        updateInquiryStatus,
        uploadDocumentToInquiry,
        saveUniMatchProfile,
        addUniversity,
        updateUniversity,
        deleteUniversity,
        addScholarship,
        updateScholarship,
        deleteScholarship,
        addQuestion,
        addAnswer,
        resetToSampleData,
        allInquiries
      }}
    >
      {children}
    </UniSathiContext.Provider>
  );
};

export const useUniSathi = () => {
  const context = useContext(UniSathiContext);
  if (!context) {
    throw new Error('useUniSathi must be used within a UniSathiProvider');
  }
  return context;
};
