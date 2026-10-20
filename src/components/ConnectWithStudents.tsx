import React, { useState } from 'react';
import { 
  Users, 
  MessageSquare, 
  ShieldCheck, 
  Send, 
  ThumbsUp, 
  Filter, 
  AlertTriangle, 
  Lock, 
  CheckCircle2, 
  MapPin, 
  GraduationCap, 
  X,
  Search,
  Flag
} from 'lucide-react';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { SeniorMentor, QuestionAnswer } from '../types/index.ts';

export const ConnectWithStudents: React.FC = () => {
  const { 
    mentors, 
    questions, 
    addQuestion, 
    addAnswer, 
    currentUser 
  } = useUniSathi();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [askModalOpen, setAskModalOpen] = useState(false);
  const [newQuestionText, setNewQuestionText] = useState('');
  const [newQuestionCategory, setNewQuestionCategory] = useState<any>('Admission & Visas');
  const [askerName, setAskerName] = useState(currentUser?.name || '');

  // 1-on-1 Message Request Modal
  const [activeMentorForChat, setActiveMentorForChat] = useState<SeniorMentor | null>(null);
  const [chatMessage, setChatMessage] = useState('');
  const [chatSent, setChatSent] = useState(false);
  const [chatConsent, setChatConsent] = useState(false);

  // Quick reply input for Q&A
  const [replyOpenForQ, setReplyOpenForQ] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Report modal
  const [reportSuccess, setReportSuccess] = useState<string | null>(null);

  const categories = [
    'All',
    'Admission & Visas',
    'Campus Life & Hostels',
    'Fees & Scholarships',
    'NEB Equivalence',
    'Food & Culture'
  ];

  const filteredQuestions = questions.filter(q => {
    if (selectedCategory !== 'All' && q.category !== selectedCategory) return false;
    return true;
  });

  const handlePostQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;
    addQuestion(newQuestionText.trim(), newQuestionCategory, askerName.trim() || 'Nepali Applicant');
    setNewQuestionText('');
    setAskModalOpen(false);
  };

  const handlePostReply = (qId: string) => {
    if (!replyText.trim()) return;
    addAnswer(qId, replyText.trim(), currentUser?.name || 'Nepali Senior Mentor');
    setReplyText('');
    setReplyOpenForQ(null);
  };

  const handleSendChatRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim() || !chatConsent) return;
    setChatSent(true);
    setTimeout(() => {
      setChatSent(false);
      setActiveMentorForChat(null);
      setChatMessage('');
      setChatConsent(false);
    }, 2500);
  };

  const handleReport = (itemType: string) => {
    setReportSuccess(`Report submitted for review by UniSathi moderation team. Thank you for keeping our community safe.`);
    setTimeout(() => setReportSuccess(null), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 animate-fadeIn">
      {/* Community Header */}
      <div className="bg-gradient-to-r from-[#0A192F] via-[#102B4E] to-[#1E3A8A] rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/20 text-orange-300 border border-orange-500/30">
            <Users className="w-3.5 h-3.5 text-orange-400" />
            <span>Connect With Students (CWS) Hub</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            Real Guidance from Nepali Seniors in India
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Connect with verified seniors from Pokhara, Kathmandu, Chitwan, and across Nepal studying at top Indian universities. Ask about campus reality, food, NEB equivalence, and hostel life with 100% privacy protection.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setAskModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold shadow-lg shadow-orange-500/20 transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Ask Community a Question</span>
            </button>

            <span className="text-xs text-slate-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Strict Anti-Spam & Contact Privacy Protection
            </span>
          </div>
        </div>
      </div>

      {reportSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{reportSuccess}</span>
        </div>
      )}

      {/* SECTION 1: Featured Verified Nepali Student Mentors */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display">
              Verified Nepali Student Mentors
            </h2>
            <p className="text-xs text-slate-500">
              Each mentor holds an active student ID and confirmed enrollment in their respective university.
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
            {mentors.length} Verified Mentors Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mentors.map(mentor => (
            <div 
              key={mentor.id}
              className="bg-white rounded-2xl border border-slate-200 hover:border-blue-400 shadow-xs hover:shadow-lg transition-all p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Avatar & Identification */}
                <div className="flex items-start gap-3">
                  <div className="relative shrink-0">
                    <img
                      src={mentor.avatarUrl}
                      alt={mentor.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-200"
                    />
                    {mentor.verifiedBadge && (
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center ring-2 ring-white" title="Verified Nepali Student">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-slate-900 text-base leading-tight truncate">
                        {mentor.name}
                      </h3>
                    </div>
                    <div className="text-xs text-orange-600 font-semibold flex items-center gap-1 mt-0.5">
                      <span>From {mentor.fromCityNepal}</span>
                    </div>
                    <div className="text-xs text-slate-500 flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{mentor.course}</span>
                    </div>
                  </div>
                </div>

                {/* University & Year */}
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                  <div className="font-semibold text-slate-800 line-clamp-1">
                    {mentor.currentUniversity}
                  </div>
                  <div className="text-slate-500 flex items-center justify-between">
                    <span>{mentor.yearOfStudy}</span>
                    <span className="text-emerald-700 font-semibold">
                      {mentor.helpfulAnswersCount} answers contributed
                    </span>
                  </div>
                </div>

                {/* Mentor Bio */}
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  "{mentor.about}"
                </p>

                {/* Languages spoken */}
                <div className="flex flex-wrap gap-1 text-[11px]">
                  {mentor.languages.map((lang, lIdx) => (
                    <span key={lIdx} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleReport('mentor')}
                  className="p-1.5 text-slate-400 hover:text-slate-600 text-xs flex items-center gap-1"
                  title="Report improper profile"
                >
                  <Flag className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveMentorForChat(mentor);
                    setChatSent(false);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#0A192F] hover:bg-[#1E3A8A] flex items-center gap-1.5 transition-all shadow-xs"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-orange-400" />
                  <span>Request 1-on-1 Guidance</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: Community Questions & Answers Feed */}
      <div className="space-y-6 pt-4 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display">
              Nepali Community Q&A Feed
            </h2>
            <p className="text-xs text-slate-500">
              Browse authentic answers about visas, banking, food, and TU equivalence submitted by verified students.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAskModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-orange-50 text-orange-800 border border-orange-200 text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto hover:bg-orange-100 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-orange-600" />
            <span>Post a Question</span>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#0A192F] text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Q&A List */}
        <div className="space-y-4">
          {filteredQuestions.map(item => (
            <div 
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs"
            >
              {/* Question Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-800 border border-blue-200 inline-block">
                    {item.category}
                  </span>
                  <h3 className="font-extrabold text-slate-900 text-base sm:text-lg leading-snug">
                    {item.question}
                  </h3>
                  <div className="text-xs text-slate-500">
                    Asked by <strong>{item.askedBy}</strong> • {item.askedDate}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleReport('question')}
                  className="text-slate-400 hover:text-slate-600 p-1"
                  title="Report question"
                >
                  <Flag className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Answers List */}
              <div className="space-y-3 pt-2">
                {item.answers.map(ans => (
                  <div 
                    key={ans.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-[11px]">
                          {ans.mentorName.charAt(0)}
                        </div>
                        <span className="font-bold text-slate-900">{ans.mentorName}</span>
                        {ans.isVerifiedStudent && (
                          <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold flex items-center gap-0.5">
                            <ShieldCheck className="w-3 h-3 text-blue-700" />
                            Verified Senior ({ans.mentorUni})
                          </span>
                        )}
                      </div>
                      <span className="text-slate-400 text-[11px]">{ans.answeredDate}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pl-8">
                      {ans.answerText}
                    </p>

                    <div className="pl-8 pt-1 flex items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1 font-semibold text-blue-700">
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{ans.upvotes} helpful</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reply Trigger */}
              <div className="pt-2 border-t border-slate-100">
                {replyOpenForQ === item.id ? (
                  <div className="space-y-2 mt-2">
                    <textarea
                      rows={3}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Share your verified experience or advice..."
                      className="w-full p-3 rounded-xl border border-slate-300 text-xs focus:outline-hidden focus:border-blue-600"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setReplyOpenForQ(null)}
                        className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900 font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePostReply(item.id)}
                        className="px-4 py-1.5 rounded-lg bg-[#0A192F] text-white text-xs font-bold hover:bg-[#1E3A8A]"
                      >
                        Submit Response
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setReplyOpenForQ(item.id)}
                    className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Contribute an Answer / Advice</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL 1: Post a Question */}
      {askModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-orange-500" />
                <span>Ask the Nepali Community</span>
              </h3>
              <button
                type="button"
                onClick={() => setAskModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePostQuestion} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Question
                </label>
                <textarea
                  required
                  rows={3}
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  placeholder="e.g. How is the Nepali food mess in VIT? Can we open an Indian bank account using citizenship?"
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={newQuestionCategory}
                    onChange={(e) => setNewQuestionCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:border-blue-600"
                  >
                    <option value="Admission & Visas">Admission & Visas</option>
                    <option value="Campus Life & Hostels">Campus Life & Hostels</option>
                    <option value="Fees & Scholarships">Fees & Scholarships</option>
                    <option value="NEB Equivalence">NEB Equivalence</option>
                    <option value="Food & Culture">Food & Culture</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Name / City
                  </label>
                  <input
                    type="text"
                    value={askerName}
                    onChange={(e) => setAskerName(e.target.value)}
                    placeholder="e.g. Suman (Chitwan)"
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-500 flex items-start gap-2">
                <Lock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Privacy Rule:</strong> Do not post personal phone numbers, WhatsApp links, or banking details in public questions.
                </span>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setAskModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold shadow-xs"
                >
                  Publish Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: 1-on-1 Guidance Request */}
      {activeMentorForChat && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-5 animate-scaleUp">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <img
                  src={activeMentorForChat.avatarUrl}
                  alt=""
                  className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                />
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Request 1-on-1 Chat with {activeMentorForChat.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {activeMentorForChat.currentUniversity} • {activeMentorForChat.course}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveMentorForChat(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {chatSent ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-slate-900 text-base">
                  Guidance Request Dispatched!
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  {activeMentorForChat.name} will receive your message in the UniSathi platform portal. You will receive an in-app notification when they reply.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendChatRequest} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Initial Message / Specific Questions
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Namaste dai/didi, I am planning to join VIT for CSE from Nepal. Could you tell me about the hostel booking deadline and if direct bus/train is convenient?"
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:border-blue-600 focus:outline-hidden"
                  />
                </div>

                {/* Consent & Privacy Notice (Prompt requirement #7) */}
                <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl space-y-2">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={chatConsent}
                      onChange={(e) => setChatConsent(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-xs text-slate-700 leading-snug">
                      I agree to communicate respectfully through UniSathi's protected messenger. My email and phone number will remain private unless I mutually consent to share later.
                    </span>
                  </label>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveMentorForChat(null)}
                    className="px-4 py-2 text-xs font-bold text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!chatConsent || !chatMessage.trim()}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                      chatConsent && chatMessage.trim()
                        ? 'bg-[#0A192F] hover:bg-[#1E3A8A] text-white shadow-xs'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Guidance Request</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
