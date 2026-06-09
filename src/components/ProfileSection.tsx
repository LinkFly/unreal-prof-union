import React, { useState } from 'react';
import { UserProfile, TestResult, Vacancy, SkillDetails } from '../types';
import { 
  Award, 
  User, 
  MapPin, 
  CheckCircle, 
  ChevronRight, 
  Sliders, 
  BookOpen, 
  Briefcase,
  History,
  FileCheck,
  Building
} from 'lucide-react';

interface ProfileProps {
  currentUser: UserProfile;
  evaluationHistory: TestResult[];
  vacancies: Vacancy[];
  onUpdateBio: (bio: string, techs: string) => void;
}

export default function ProfileSection({
  currentUser,
  evaluationHistory,
  vacancies,
  onUpdateBio
}: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedBio, setEditedBio] = useState(currentUser.bio || '');
  const [editedTechs, setEditedTechs] = useState(currentUser.technologies?.join(', ') || '');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateBio(editedBio, editedTechs);
    setIsEditing(false);
  };

  const myApplications = vacancies.filter(v => currentUser.email && v.appliedEmails?.includes(currentUser.email));

  const skills: SkillDetails[] = [
    { name: 'C++ Programming', score: currentUser.skills?.cpp || 50, description: 'Написание нативного С++ кода для игрового ядра, управление указателями и сборщиком мусора.' },
    { name: 'Blueprints Visuals', score: currentUser.skills?.blueprints || 50, description: 'Проектирование визуальной игровой логики, связующие элементы UMG интерфейсов.' },
    { name: 'Multiplayer Replication', score: currentUser.skills?.multiplayer || 50, description: 'Сетевое клиент-серверное взаимодействие, оптимизация трафика RPC, OnRep.' },
    { name: 'Performance Optimization', score: currentUser.skills?.optimization || 50, description: 'Профилирование CPU/GPU потоков через профайлеры, чистка спагетти.' },
    { name: 'Shaders & Rendering', score: currentUser.skills?.rendering || 50, description: 'Настройка материалов, оптимизация Draw Calls, Nanite интеграция.' }
  ];

  return (
    <div id="profile_view" className="space-y-6 animate-fade-in py-4 text-left">
      
      {/* 1. Main Profile header card */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-5 items-start">
          <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-700 to-slate-900 text-white flex items-center justify-center font-black text-2xl uppercase border ring-4 ring-blue-50">
            {currentUser.name[0]}
          </div>

          <div className="flex-grow space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-black text-slate-800 leading-none">{currentUser.name}</h2>
              {currentUser.role === 'developer' && currentUser.grade && (
                <span className="bg-blue-650 text-white font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1">
                  <Award className="h-3.5 w-3.5" />
                  Grade: {currentUser.grade}
                </span>
              )}
            </div>

            <p className="text-xs text-slate-400 font-bold">
              Специализация: {currentUser.role === 'developer' ? 'Разработчик Unreal Engine' : currentUser.role === 'admin' ? 'Администратор союза' : 'Работодатель (HR)'}
            </p>

            <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">
              {currentUser.bio || 'Краткое описание профессиональных интересов еще не добавлено.'}
            </p>

            {/* Technologies pills tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {currentUser.technologies?.map((tech, idx) => (
                <span key={idx} className="text-[10px] font-bold text-blue-700 bg-blue-50/50 px-2.5 py-0.5 rounded-full border border-blue-100">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-2 border rounded-xl text-xs font-semibold hover:bg-slate-50 transition-all cursor-pointer flex-shrink-0"
          >
            {isEditing ? 'Свернуть' : 'Редактировать анкету'}
          </button>
        </div>

        {/* Update bio panel form */}
        {isEditing && (
          <form onSubmit={handleSave} className="mt-5 border-t border-slate-100 pt-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">О себе:</label>
                <textarea
                  required
                  rows={3}
                  value={editedBio}
                  onChange={(e) => setEditedBio(e.target.value)}
                  className="w-full p-2 border rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Стек (через запятую):</label>
                <input
                  type="text"
                  required
                  value={editedTechs}
                  onChange={(e) => setEditedTechs(e.target.value)}
                  className="w-full p-2 border rounded-lg text-xs"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 text-xs">
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold">Сохранить</button>
            </div>
          </form>
        )}
      </div>

      {currentUser.role === 'developer' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Competence scores bars */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <Sliders className="h-4.5 w-4.5 text-blue-600" />
                Карта Компетенций: {currentUser.grade || 'Junior'} Unreal Dev
              </h3>
              <div className="text-[10px] text-slate-400 font-bold bg-slate-50 px-2 py-0.5 rounded border">
                Аттестационная панель
              </div>
            </div>

            {/* Visual 5-Column Bar Chart corresponding to matching design styles */}
            <div className="grid grid-cols-5 gap-3 sm:gap-4 h-48 items-end border-b border-slate-100 pb-6 pt-4 px-2">
              {skills.map((st, i) => (
                <div key={i} className="flex flex-col items-center gap-2 group cursor-help" title={st.description}>
                  <div className="w-full bg-blue-50/70 hover:bg-blue-100/50 border border-blue-100/30 rounded-t-lg relative flex flex-col justify-end h-36 overflow-hidden">
                    <div 
                      className="bg-blue-650 hover:bg-blue-600 rounded-t-md transition-all duration-700 w-full"
                      style={{ height: `${st.score}%` }}
                    />
                  </div>
                  <span className="text-[9px] font-extrabold text-slate-500 uppercase tracking-tight text-center truncate w-full">
                    {st.name.replace(' Programming', '').replace(' Visuals', '').replace(' Replication', '').replace(' Optimization', '').replace(' & Rendering', '')}
                  </span>
                  <span className="text-[10px] font-black text-blue-700 leading-none">
                    {st.score}%
                  </span>
                </div>
              ))}
            </div>

            {/* List with detailed descriptions */}
            <div className="space-y-4 pt-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Детализация подсистем</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skills.map((st, i) => (
                  <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100/80 space-y-1">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                      <span>{st.name}</span>
                      <span className="text-blue-700">{st.score}%</span>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-normal">{st.description}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Qualification Certificates & Applies lists */}
          <div className="space-y-6">
            
            {/* 1. Verified assessments list history */}
            <div className="bg-white border rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <History className="h-4.5 w-4.5 text-blue-600" />
                История контроля и тестов ({evaluationHistory.length})
              </h3>

              <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
                {evaluationHistory.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">Аттестационное тестирование пока не пройдено.</p>
                ) : (
                  evaluationHistory.map(hist => (
                    <div key={hist.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                        <span>Срез: {hist.score}% баллов</span>
                        <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                          {hist.suggestedGrade}
                        </span>
                      </div>
                      <span className="text-[9px] text-slate-400 block pb-1 border-b border-dashed">
                        {new Date(hist.date).toLocaleDateString()} в {new Date(hist.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {hist.recommendedFocus.length > 0 && (
                        <p className="text-[10px] text-slate-500 leading-normal line-clamp-1">Рекомед.: {hist.recommendedFocus[0]}</p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* 2. My application applies */}
            <div className="bg-white border rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <Briefcase className="h-4.5 w-4.5 text-blue-600" />
                Мои Отклики на вакансии ({myApplications.length})
              </h3>

              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {myApplications.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">Вы еще не откликались на вакансии.</p>
                ) : (
                  myApplications.map(ap => (
                    <div key={ap.id} className="p-3 bg-blue-50/20 rounded-xl border border-blue-105/10 flex items-center justify-between text-xs transition hover:bg-blue-50/40">
                      <div>
                        <span className="font-bold text-slate-800 block leading-tight">{ap.title}</span>
                        <span className="text-[10px] text-slate-400 mt-1 block font-medium uppercase tracking-wide">{ap.companyName}</span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border px-1.5 py-0.5 rounded flex items-center gap-0.5">
                        <CheckCircle className="h-3 w-3 inline text-emerald-600" />
                        Активен
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
