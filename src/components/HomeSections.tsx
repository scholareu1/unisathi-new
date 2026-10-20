import React from 'react';
import { 
  Sparkles, 
  Search, 
  Users, 
  FileCheck, 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  GraduationCap, 
  ShieldCheck, 
  Award,
  ChevronRight
} from 'lucide-react';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { UniversityCard } from './UniversityCard.tsx';

export const HowItWorksSection: React.FC = () => {
  const { setActiveTab } = useUniSathi();

  const steps = [
    {
      num: '01',
      title: 'Discover & Smart Match',
      desc: 'Browse verified Indian universities or use UniMatch to analyze your Class 12 NEB percentage and annual budget in NPR/INR.',
      badge: 'Step 1'
    },
    {
      num: '02',
      title: 'Compare & Connect with Seniors',
      desc: 'Evaluate side-by-side fee matrices and chat with verified Nepali seniors studying at the campus regarding hostel food, life, and teachers.',
      badge: 'Step 2'
    },
    {
      num: '03',
      title: 'Get Free Admission & Visa Guidance',
      desc: 'Submit your pre-admission inquiry with your document checklist. Receive counselor support for provisional offers and TU equivalence.',
      badge: 'Step 3'
    }
  ];

  return (
    <section className="py-16 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200 uppercase tracking-wider">
            Clear, Transparent Process
          </span>
          <h2 className="text-3xl font-extrabold text-[#0A192F] font-display">
            How UniSathi Works in Three Simple Steps
          </h2>
          <p className="text-sm text-slate-600">
            From your hometown in Nepal to your first day in an Indian university lecture hall—we walk beside you every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((st, idx) => (
            <div 
              key={st.num}
              className="p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-orange-300 transition-all space-y-4 relative group"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-extrabold font-display text-orange-500">
                  {st.num}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-slate-700 border border-slate-200">
                  {st.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                {st.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {st.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setActiveTab('unimatch')}
            className="px-6 py-3 rounded-xl bg-[#0A192F] hover:bg-[#1E3A8A] text-white text-xs sm:text-sm font-bold shadow-md inline-flex items-center gap-2 transition-all"
          >
            <span>Start with UniMatch Smart Finder</span>
            <ArrowRight className="w-4 h-4 text-orange-400" />
          </button>
        </div>
      </div>
    </section>
  );
};

export const PopularCoursesSection: React.FC<{ onSelectCourse: (stream: string) => void }> = ({ onSelectCourse }) => {
  const { setActiveTab } = useUniSathi();

  const courses = [
    { name: 'B.Tech in Computer Science & AI', count: '14+ Universities', stream: 'Engineering & Tech', icon: '💻' },
    { name: 'B.Sc Nursing (INC Approved)', count: '9+ Universities', stream: 'Medicine & Health', icon: '🩺' },
    { name: 'Bachelor of Business Administration (BBA)', count: '18+ Universities', stream: 'Management', icon: '📈' },
    { name: 'Bachelor of Computer Applications (BCA)', count: '12+ Universities', stream: 'Engineering & Tech', icon: '⚡' },
    { name: 'Bachelor of Pharmacy (B.Pharm)', count: '8+ Universities', stream: 'Medicine & Health', icon: '💊' },
    { name: 'B.A. LL.B. (5-Year Integrated Law)', count: '6+ Universities', stream: 'Law & Humanities', icon: '⚖️' }
  ];

  return (
    <section className="py-14 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">
              Trending for 2026 Admissions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display mt-1">
              Popular Programs for Nepali Students
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab('universities')}
            className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 self-start sm:self-auto"
          >
            <span>View All Degrees</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {courses.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                onSelectCourse(item.stream);
                setActiveTab('universities');
              }}
              className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-orange-400 hover:shadow-md transition-all text-left flex flex-col justify-between space-y-3 group"
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <h3 className="font-bold text-slate-900 text-xs leading-snug group-hover:text-orange-600 transition-colors">
                  {item.name}
                </h3>
                <span className="text-[10px] text-slate-500 block mt-1">
                  {item.count}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'Prajwol Khadka',
      from: 'Pokhara, Kaski',
      studyAt: 'MAHE Manipal — B.Tech CSE (3rd Year)',
      quote: 'UniSathi saved our family from paying arbitrary consultancy commission fees. They showed us the real fee structure in both INR and NPR, guided us through the SAARC waiver, and even connected me with senior seniors from Pokhara before I flew!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&q=80'
    },
    {
      name: 'Samikshya Adhikari',
      from: 'Bharatpur, Chitwan',
      studyAt: 'Sharda University — B.Sc Nursing (Final Year)',
      quote: 'Being a girl travelling outside Nepal for the first time, my parents were nervous about hostel security and food. UniSathi helped us check hostel photos, connected us with the Nepali student association, and verified clinical hospital shifts.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80'
    },
    {
      name: 'Rabin Shrestha',
      from: 'Birgunj, Parsa',
      studyAt: 'Chandigarh University — BBA (2nd Year)',
      quote: 'UniMatch accurately calculated my CUCET scholarship bracket. My tuition was reduced by 40% based on my NEB 81% result. UniSathi is truly a trustworthy digital platform for all Nepali brothers and sisters.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80'
    }
  ];

  return (
    <section className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
            Student Stories
          </span>
          <h2 className="text-3xl font-extrabold text-[#0A192F] font-display">
            Loved by Nepali Students Across India
          </h2>
          <p className="text-sm text-slate-600">
            Read authentic experiences from students who used UniSathi to find their right university and scholarships.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-3xl bg-slate-50/70 border border-slate-200 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex text-amber-400 gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/80 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-300"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{t.name}</h4>
                  <div className="text-[11px] text-orange-600 font-semibold">{t.from}</div>
                  <div className="text-[10px] text-slate-500">{t.studyAt}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
