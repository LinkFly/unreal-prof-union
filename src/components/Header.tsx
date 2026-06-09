import React, { useState } from 'react';
import { 
  Shield, 
  User, 
  Briefcase, 
  HelpCircle, 
  Bell, 
  ChevronDown, 
  CheckCircle, 
  Circle, 
  Terminal,
  Layers,
  Sparkles
} from 'lucide-react';
import { UserProfile, AppNotification } from '../types';

interface HeaderProps {
  currentUser: UserProfile;
  onChangeUserRole: (role: 'developer' | 'employer' | 'admin' | 'guest') => void;
  notifications: AppNotification[];
  onMarkNotificationRead: (id: string) => void;
  onClearNotifications: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({
  currentUser,
  onChangeUserRole,
  notifications,
  onMarkNotificationRead,
  onClearNotifications,
  activeTab,
  setActiveTab
}: HeaderProps) {
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const roles = [
    { id: 'guest', name: 'Гость (Наблюдатель)', icon: HelpCircle, color: 'text-slate-400 bg-slate-500/10' },
    { id: 'developer', name: 'Разработчик (C++)', icon: User, color: 'text-blue-500 bg-blue-500/10' },
    { id: 'employer', name: 'Работодатель (HR)', icon: Briefcase, color: 'text-amber-500 bg-amber-500/10' },
    { id: 'admin', name: 'Администратор', icon: Shield, color: 'text-rose-500 bg-rose-500/10' },
  ];

  const currentRoleInfo = roles.find(r => r.id === currentUser.role) || roles[0];

  const tabs = [
    { id: 'grades', name: 'Система грейдов', roles: ['guest', 'developer', 'employer', 'admin'] },
    { id: 'evaluation', name: 'Оценка квалификации', roles: ['developer', 'admin'] },
    { id: 'profile', name: 'Мой профиль', roles: ['developer', 'employer', 'admin'] },
    { id: 'community', name: 'Обмен опытом', roles: ['guest', 'developer', 'employer', 'admin'] },
    { id: 'proposals', name: 'Предложения грейдинга', roles: ['guest', 'developer', 'admin'] },
    { id: 'reviews', name: 'Отзывы о компаниях', roles: ['guest', 'developer', 'employer', 'admin'] },
    { id: 'vacancies', name: 'Вакансии', roles: ['guest', 'developer', 'employer', 'admin'] },
    { id: 'admin', name: 'Админка', roles: ['admin'] },
  ];

  const filteredTabs = tabs.filter(tab => tab.roles.includes(currentUser.role));

  return (
    <header id="main_header" className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo and Brand */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('grades')}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 via-blue-850 to-slate-900 shadow-md shadow-blue-500/20 text-white">
            <span className="font-extrabold text-lg tracking-tighter">U</span>
            <span className="font-bold text-xs tracking-tight text-blue-300">P</span>
          </div>
          <div>
            <span className="block text-lg font-bold tracking-tight text-slate-900 leading-tight">
              Unreal<span className="text-blue-600">Prof</span>Union
            </span>
            <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-medium leading-none">
              unreal-prof-union.ru
            </span>
          </div>
        </div>

        {/* Dynamic Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {filteredTabs.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`nav_btn_${tab.id}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  setShowNotificationMenu(false);
                }}
                className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'text-blue-700 bg-blue-50/70 shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
                }`}
              >
                {tab.name}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-blue-600 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* User Utilities & Role Switcher */}
        <div id="user_utils" className="flex items-center gap-4">
          
          {/* Dynamic "Professional Polish" Grade Badge */}
          {currentUser.role === 'developer' && currentUser.grade && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full border border-emerald-200 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Грейд союза: {currentUser.grade}
            </div>
          )}
          
          {/* Notifications Trigger */}
          <div className="relative">
            <button
              id="notifications_bell_btn"
              onClick={() => {
                setShowNotificationMenu(!showNotificationMenu);
                setShowRoleMenu(false);
              }}
              className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-150 rounded-lg transition-colors cursor-pointer"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white ring-2 ring-white animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown Menu */}
            {showNotificationMenu && (
              <div 
                id="notifications_panel" 
                className="absolute right-0 mt-3 w-80 rounded-xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-black/5 z-50 animate-fade-in"
              >
                <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2 pb-2">
                  <span className="text-xs font-bold text-slate-800">Уведомления ({unreadCount} новых)</span>
                  {notifications.length > 0 && (
                    <button 
                      onClick={() => {
                        onClearNotifications();
                        setShowNotificationMenu(false);
                      }} 
                      className="text-[10px] text-blue-600 hover:underline font-semibold"
                    >
                      Очистить все
                    </button>
                  )}
                </div>
                
                <div className="max-h-64 overflow-y-auto py-1">
                  {notifications.length === 0 ? (
                    <div className="py-8 text-center">
                      <CheckCircle className="mx-auto h-8 w-8 text-slate-300 mb-2" />
                      <p className="text-xs text-slate-400">Уведомлений пока нет</p>
                    </div>
                  ) : (
                    notifications.map(notif => (
                      <div 
                        key={notif.id} 
                        id={`notif_item_${notif.id}`}
                        onClick={() => onMarkNotificationRead(notif.id)}
                        className={`group flex items-start gap-2.5 p-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                          notif.isRead ? 'hover:bg-slate-50' : 'bg-blue-50/50 hover:bg-blue-50'
                        }`}
                      >
                        <div className="mt-0.5">
                          {notif.isRead ? (
                            <Circle className="h-2 w-2 text-slate-300 fill-slate-300" />
                          ) : (
                            <Circle className="h-2 w-2 text-blue-600 fill-blue-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xs font-bold text-slate-800 leading-snug">{notif.title}</h4>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-normal">{notif.content}</p>
                          <span className="block text-[9px] text-slate-400 mt-1">
                            {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Role Switcher Widget */}
          <div className="relative">
            <button
              id="role_switcher_dropdown_btn"
              onClick={() => {
                setShowRoleMenu(!showRoleMenu);
                setShowNotificationMenu(false);
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50/50 hover:bg-slate-50 shadow-sm text-left transition-all duration-150 cursor-pointer"
            >
              <div className={`p-1 rounded-lg ${currentRoleInfo.color}`}>
                <currentRoleInfo.icon className="h-4 w-4" />
              </div>
              <div className="hidden sm:block">
                <span className="block text-[9px] text-slate-400 font-semibold uppercase tracking-wider leading-none">Роль в демо</span>
                <span className="block text-xs font-bold text-slate-800 leading-tight flex items-center gap-1">
                  {currentUser.name} 
                </span>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>

            {showRoleMenu && (
              <div 
                id="role_switcher_menu" 
                className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-black/5 z-50 animate-fade-in"
              >
                <div className="px-3 py-2 border-b border-slate-100 mb-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Переключить роль</span>
                  <p className="text-[11px] text-slate-500">Позволяет протестировать весь функционал платформы</p>
                </div>
                {roles.map(r => (
                  <button
                    key={r.id}
                    id={`role_opt_${r.id}`}
                    onClick={() => {
                      onChangeUserRole(r.id as any);
                      setShowRoleMenu(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                      currentUser.role === r.id 
                        ? 'bg-blue-50 text-blue-700 font-semibold' 
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg ${r.color}`}>
                      <r.icon className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-bold">{r.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Mobile nav indicator bar */}
      <div className="lg:hidden flex overflow-x-auto border-t border-slate-100 px-2 py-1 gap-1 items-center bg-slate-50/50 scrollbar-none">
        {filteredTabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${
                isActive 
                  ? 'text-blue-800 bg-blue-100/60 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
              }`}
            >
              {tab.name}
            </button>
          );
        })}
      </div>
    </header>
  );
}
