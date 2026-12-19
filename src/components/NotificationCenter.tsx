import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  X, 
  CheckCheck, 
  Award, 
  GraduationCap, 
  Clock, 
  FileCheck2, 
  MessageSquare, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useUniKhoj, NavigationTab } from '../context/UniKhojContext.tsx';

export interface AppNotification {
  id: string;
  title: string;
  category: 'announcement' | 'scholarship' | 'application' | 'deadline' | 'community';
  message: string;
  timestamp: string;
  isRead: boolean;
  actionTab?: NavigationTab;
}

export const NotificationCenter: React.FC = () => {
  const { setActiveTab } = useUniKhoj();
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'notif-1',
      title: 'SAARC 2026 Admissions Open',
      category: 'announcement',
      message: 'NAAC A++ Indian universities have opened dedicated SAARC seats for Nepali students.',
      timestamp: 'Just now',
      isRead: false,
      actionTab: 'universities'
    },
    {
      id: 'notif-2',
      title: 'COMPEX 2026 Circular Released',
      category: 'scholarship',
      message: 'Embassy of India Kathmandu updated the COMPEX engineering & medical quota circular.',
      timestamp: '2 hours ago',
      isRead: false,
      actionTab: 'scholarships'
    },
    {
      id: 'notif-3',
      title: 'Chandigarh University Deadline',
      category: 'deadline',
      message: 'Early application scholarship deadline for Nepali applicants is June 25, 2026.',
      timestamp: '1 day ago',
      isRead: false,
      actionTab: 'universities'
    },
    {
      id: 'notif-4',
      title: 'Ambassador Reply Received',
      category: 'community',
      message: 'Senior Ambassador Bipin (VIT CSE, from Pokhara) answered your hostel food inquiry.',
      timestamp: '2 days ago',
      isRead: true,
      actionTab: 'connect'
    }
  ]);

  // Fetch notifications from server
  useEffect(() => {
    fetch('/api/notifications')
      .then(res => res.json())
      .then(data => {
        if (data.notifications) {
          setNotifications(data.notifications);
        }
      })
      .catch(() => {
        // fallback to initial state
      });
  }, []);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    fetch('/api/notifications/mark-read', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    }).catch(() => {});
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    fetch('/api/notifications/mark-read', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ markAll: true })
    }).catch(() => {});
  };

  const handleNotificationClick = (n: AppNotification) => {
    handleMarkAsRead(n.id);
    if (n.actionTab) {
      setActiveTab(n.actionTab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const getCategoryStyle = (category: AppNotification['category']) => {
    switch (category) {
      case 'announcement':
        return {
          icon: <GraduationCap className="w-4 h-4 text-blue-600" />,
          badgeBg: 'bg-blue-50 border-blue-100 text-blue-600'
        };
      case 'scholarship':
        return {
          icon: <Award className="w-4 h-4 text-emerald-600" />,
          badgeBg: 'bg-emerald-50 border-emerald-100 text-emerald-600'
        };
      case 'application':
        return {
          icon: <FileCheck2 className="w-4 h-4 text-orange-600" />,
          badgeBg: 'bg-orange-50 border-orange-100 text-orange-600'
        };
      case 'deadline':
        return {
          icon: <Clock className="w-4 h-4 text-rose-600" />,
          badgeBg: 'bg-rose-50 border-rose-100 text-rose-600'
        };
      case 'community':
        return {
          icon: <MessageSquare className="w-4 h-4 text-purple-600" />,
          badgeBg: 'bg-purple-50 border-purple-100 text-purple-600'
        };
    }
  };

  return (
    <div className="relative">
      {/* Sleek Minimalist Notification Bell with Subtle Animated Pulse Dot */}
      <button
        type="button"
        data-testid="notification-bell-btn"
        onClick={() => setIsOpen(!isOpen)}
        className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer border ${
          isOpen
            ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
            : 'bg-slate-50/90 hover:bg-slate-100 text-slate-700 hover:text-slate-950 border-slate-200/80'
        }`}
        aria-label="Open live notifications"
        title="Live updates & admissions alerts"
      >
        <Bell className="w-4 h-4 stroke-[2.2]" />
        {unreadCount > 0 && (
          <span
            data-testid="notification-pulse-dot"
            className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5"
          >
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 ring-2 ring-white"></span>
          </span>
        )}
      </button>

      {/* Sleek Animated Glassmorphic Notification Popover */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 top-14 sm:top-16 z-40 glass-menu-backdrop animate-fadeIn" 
            onClick={() => setIsOpen(false)}
          />
          <div
            data-testid="notification-popover-card"
            className="absolute right-0 mt-2.5 w-[320px] sm:w-[360px] z-50 glass-menu-panel rounded-2xl p-3 animate-in fade-in slide-in-from-top-2 duration-250 ease-out text-slate-800"
          >
            {/* Minimalist Header */}
            <div className="px-1.5 pb-2.5 mb-1.5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-extrabold text-xs sm:text-sm text-slate-900 tracking-tight">
                  Live Updates
                </span>
                {unreadCount > 0 && (
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                    {unreadCount} new
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    data-testid="notification-mark-all-read-btn"
                    onClick={handleMarkAllAsRead}
                    className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 px-2 py-1 rounded-lg hover:bg-blue-50/70 transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    <span>Mark read</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                  aria-label="Close notifications"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Clean Staggered Notification Items */}
            <div className="max-h-80 overflow-y-auto space-y-1 pr-0.5">
              {notifications.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400 font-medium">
                  All caught up! No new notifications.
                </div>
              ) : (
                notifications.map((n, index) => {
                  const style = getCategoryStyle(n.category);
                  return (
                    <div
                      key={n.id}
                      data-testid={`notification-item-${n.id}`}
                      style={{ animationDelay: `${index * 45}ms` }}
                      onClick={() => handleNotificationClick(n)}
                      className={`group transition-all duration-200 hover:bg-slate-50 rounded-xl p-2.5 cursor-pointer flex items-start gap-2.5 animate-in fade-in slide-in-from-top-2 ${
                        !n.isRead ? 'bg-slate-50/70' : ''
                      }`}
                    >
                      {/* Soft Icon Badge */}
                      <div className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105 ${style.badgeBg}`}>
                        {style.icon}
                      </div>

                      {/* Concise Title, Timestamp Pill & Summary */}
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className={`text-xs truncate ${!n.isRead ? 'font-extrabold text-slate-900' : 'font-semibold text-slate-700'}`}>
                            {n.title}
                          </span>
                          <span className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                            {n.timestamp}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
                          {n.message}
                        </p>
                      </div>

                      {!n.isRead && (
                        <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0 mt-1.5" />
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
