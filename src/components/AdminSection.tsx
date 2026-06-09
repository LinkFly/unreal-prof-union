import React, { useState } from 'react';
import { 
  UserProfile, 
  CompanyReview, 
  CriteriaProposal, 
  GradeCriterion, 
  PlatformStats 
} from '../types';
import { 
  Users, 
  FileCheck, 
  Star, 
  ShieldAlert, 
  PlusCircle, 
  Lock, 
  Unlock, 
  Edit, 
  BarChart4,
  Trash2,
  CheckCircle,
  TrendingUp,
  Award
} from 'lucide-react';

interface AdminProps {
  usersList: UserProfile[];
  reviews: CompanyReview[];
  proposals: CriteriaProposal[];
  criteria: GradeCriterion[];
  stats: PlatformStats;
  onModifyUser: (userId: string, updates: Partial<UserProfile>) => void;
  onApproveReview: (reviewId: string) => void;
  onAddCriterion: (critic: GradeCriterion) => void;
  onDeleteCriterion: (id: string) => void;
}

export default function AdminSection({
  usersList,
  reviews,
  proposals,
  criteria,
  stats,
  onModifyUser,
  onApproveReview,
  onAddCriterion,
  onDeleteCriterion
}: AdminProps) {
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'users' | 'moderation' | 'criteria'>('analytics');
  
  // New Criterion Form
  const [showAddCrit, setShowAddCrit] = useState(false);
  const [critTitle, setCritTitle] = useState('');
  const [critLvl, setCritLvl] = useState<'Junior' | 'Middle' | 'Senior' | 'Lead'>('Junior');
  const [critCat, setCritCat] = useState<'Language' | 'Core' | 'Architecture' | 'Tools' | 'Teamwork'>('Core');
  const [critDesc, setCritDesc] = useState('');
  const [critSubLines, setCritSubLines] = useState('Анализ дебага С++, Понимание GC');

  const handleCreateCriterion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!critTitle.trim() || !critDesc.trim()) return;

    const cri: GradeCriterion = {
      id: 'crit_' + Date.now(),
      title: critTitle,
      level: critLvl,
      category: critCat,
      description: critDesc,
      details: critSubLines.split(',').map(l => l.trim()).filter(l => l.length > 0)
    };

    onAddCriterion(cri);
    setCritTitle('');
    setCritDesc('');
    setShowAddCrit(false);
  };

  const pendingReviews = reviews.filter(r => !r.isApproved);

  return (
    <div id="admin_dashboard_view" className="space-y-6 animate-fade-in py-4 text-left">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <ShieldAlert className="h-5.5 w-5.5 text-rose-600" />
            Панель Администрирования Комитета
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Контроль стандартов, модерация пользовательского контента и аналитическая отчетность союза.
          </p>
        </div>

        {/* Sub-Tabs Nav toggler */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          {[
            { id: 'analytics', label: 'Аналитика', icon: BarChart4 },
            { id: 'users', label: 'Специалисты', icon: Users },
            { id: 'moderation', label: 'Аудит отзывов (' + pendingReviews.length + ')', icon: FileCheck },
            { id: 'criteria', label: 'Стандарты грейдов', icon: Award }
          ].map(sb => {
            const isActive = activeSubTab === sb.id;
            return (
              <button
                key={sb.id}
                onClick={() => setActiveSubTab(sb.id as any)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <sb.icon className="h-3.5 w-3.5" />
                <span>{sb.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. ANALYTICS SUBTAB */}
      {activeSubTab === 'analytics' && (
        <div className="space-y-6">
          
          {/* Quick numbers matrix */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Всего программистов', val: stats.developersCount, desc: 'Зарегистрировано в базе' },
              { label: 'Работодателей', val: stats.employersCount, desc: 'Верифицированные студии' },
              { label: 'Аттестаций пройдено', val: stats.testsPassed, desc: 'Успешные сессии тестирования' },
              { label: 'Предложений изменений', val: stats.activeProposals, desc: 'На голосовании союзом' }
            ].map((n, i) => (
              <div key={i} className="bg-white border rounded-2xl p-4 shadow-sm text-center">
                <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">{n.label}</span>
                <span className="text-2xl font-black text-slate-900 block mt-1.5">{n.val}</span>
                <span className="text-[10px] text-slate-400 block mt-1 leading-tight">{n.desc}</span>
              </div>
            ))}
          </div>

          {/* Interactive Custom SVG Chart */}
          <div className="bg-white border rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 label text-left">
              <TrendingUp className="h-4.5 w-4.5 text-blue-600" />
              Статистика ежемесячной активности союза (Аттестационные тесты)
            </h3>
            
            <div className="flex justify-center p-2">
              <svg className="w-full max-w-2xl h-48" viewBox="0 0 500 150">
                {/* Background grid lines */}
                <line x1="40" y1="20" x2="480" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="40" y1="60" x2="480" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="40" y1="100" x2="480" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                
                {/* Polyline diagram */}
                <polyline
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="40,110 110,95 180,80 250,55 320,65 390,30 460,25"
                />

                {/* Data points */}
                <circle cx="40" cy="110" r="5" fill="#1d4ed8" />
                <circle cx="110" cy="95" r="5" fill="#1d4ed8" />
                <circle cx="180" cy="80" r="5" fill="#1d4ed8" />
                <circle cx="250" cy="55" r="5" fill="#1d4ed8" />
                <circle cx="320" cy="65" r="5" fill="#1d4ed8" />
                <circle cx="390" cy="30" r="5" fill="#1d4ed8" />
                <circle cx="460" cy="25" r="5" fill="#1d4ed8" />

                {/* Interactive Tooltip values matching months */}
                <text x="40" y="135" fontSize="10" fontWeight="bold" fill="#64748b" textAnchor="middle">Дек</text>
                <text x="110" y="135" fontSize="10" fontWeight="bold" fill="#64748b" textAnchor="middle">Янв</text>
                <text x="180" y="135" fontSize="10" fontWeight="bold" fill="#64748b" textAnchor="middle">Фев</text>
                <text x="250" y="135" fontSize="10" fontWeight="bold" fill="#64748b" textAnchor="middle">Мар</text>
                <text x="320" y="135" fontSize="10" fontWeight="bold" fill="#64748b" textAnchor="middle">Апр</text>
                <text x="390" y="135" fontSize="10" fontWeight="bold" fill="#64748b" textAnchor="middle">Май</text>
                <text x="460" y="135" fontSize="10" fontWeight="bold" fill="#64748b" textAnchor="middle">Июн</text>

                {/* Values labels */}
                <text x="40" y="100" fontSize="9" fill="#2563eb" fontWeight="extrabold" textAnchor="middle">12</text>
                <text x="110" y="85" fontSize="9" fill="#2563eb" fontWeight="extrabold" textAnchor="middle">24</text>
                <text x="180" y="70" fontSize="9" fill="#2563eb" fontWeight="extrabold" textAnchor="middle">38</text>
                <text x="250" y="45" fontSize="9" fill="#2563eb" fontWeight="extrabold" textAnchor="middle">62</text>
                <text x="320" y="55" fontSize="9" fill="#2563eb" fontWeight="extrabold" textAnchor="middle">53</text>
                <text x="390" y="20" fontSize="9" fill="#2563eb" fontWeight="extrabold" textAnchor="middle">91</text>
                <text x="460" y="15" fontSize="9" fill="#2563eb" fontWeight="extrabold" textAnchor="middle">104</text>
              </svg>
            </div>
            
            <p className="text-[11px] text-slate-500 text-center leading-normal">
              Динамический тренд показывает рост доверия к сертификатам UnrealProfUnion среди лидирующих работодателей.
            </p>
          </div>

        </div>
      )}

      {/* 2. USERS MANAGEMENT SUBTAB */}
      {activeSubTab === 'users' && (
        <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">Пользователи платформы ({usersList.length})</span>
          </div>

          <div className="divide-y divide-slate-100">
            {usersList.map((usr, i) => (
              <div key={usr.id || i} className="p-4 sm:px-6 flex items-center justify-between gap-4 hover:bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-slate-150 text-slate-650 flex items-center justify-center font-bold text-sm uppercase">
                    {usr.name[0]}
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 text-xs sm:text-sm block">{usr.name}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{usr.email} | Грейд: {usr.grade || 'Не присвоен'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded border ${
                    usr.role === 'admin' 
                      ? 'bg-rose-50 text-rose-700 border-rose-250' 
                      : usr.role === 'employer' 
                        ? 'bg-amber-50 text-amber-700 border-amber-250' 
                        : 'bg-blue-50 text-blue-700 border-blue-250'
                  }`}>
                    {usr.role}
                  </span>

                  {/* Toggle Role admin / developer */}
                  <button
                    onClick={() => onModifyUser(usr.id, { role: usr.role === 'admin' ? 'developer' : 'admin' })}
                    className="px-2.5 py-1 border text-[10px] sm:text-xs font-semibold rounded-lg hover:bg-slate-50 text-slate-700 transition cursor-pointer"
                  >
                    Изменить роль
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. VERIFICATION MODERATION QUEUE */}
      {activeSubTab === 'moderation' && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-800 px-1">Отзывы программистов на проверку защитного фильтра союза ({pendingReviews.length})</h3>
          
          {pendingReviews.length === 0 ? (
            <div className="bg-white border rounded-2xl py-12 text-center text-slate-400">
              Все отзывы успешно промодерированы. Фильтр пуст!
            </div>
          ) : (
            pendingReviews.map(rev => (
              <div key={rev.id} className="bg-white border rounded-2xl p-5 shadow-sm space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[10px] font-black uppercase text-blue-600 block">На проверку • Отзыв сотрудника</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-850 mt-1">Автор: {rev.authorName} (Оценка: {rev.rating} звёзд)</h4>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => onApproveReview(rev.id)}
                      className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <CheckCircle className="h-4 w-4" />
                      Одобрить в ленту
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50 p-3 rounded-xl">
                  <div>
                    <strong className="text-emerald-700 block">Плюсы:</strong>
                    <span className="text-slate-650 mt-0.5 block">{rev.pros}</span>
                  </div>
                  <div>
                    <strong className="text-rose-700 block font-semibold">Минусы:</strong>
                    <span className="text-slate-650 mt-0.5 block">{rev.cons}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* 4. GRADING CRITERIA MANAGEMENT */}
      {activeSubTab === 'criteria' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-sm font-bold text-slate-800">Редактор критериев оценки квалификаций</h3>
            <button
              onClick={() => setShowAddCrit(!showAddCrit)}
              className="px-3.5 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <PlusCircle className="h-4 w-4" />
              Добавить критерий в систему
            </button>
          </div>

          {showAddCrit && (
            <form onSubmit={handleCreateCriterion} className="bg-white border p-5 rounded-2xl shadow-sm space-y-3">
              <span className="text-[10px] font-bold text-blue-600 uppercase block">Новый системный критерий</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Заголовок критерия (напр.: Владение C++)"
                  value={critTitle}
                  onChange={(e) => setCritTitle(e.target.value)}
                  className="p-2 border rounded-lg text-xs sm:col-span-2 focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={critLvl}
                    onChange={(e) => setCritLvl(e.target.value as any)}
                    className="p-2 border rounded-lg text-xs"
                  >
                    <option value="Junior">Junior</option>
                    <option value="Middle">Middle</option>
                    <option value="Senior">Senior</option>
                    <option value="Lead">Lead</option>
                  </select>
                  <select
                    value={critCat}
                    onChange={(e) => setCritCat(e.target.value as any)}
                    className="p-2 border rounded-lg text-xs"
                  >
                    <option value="Language">Language</option>
                    <option value="Core">Core</option>
                    <option value="Architecture">Architecture</option>
                    <option value="Tools">Tools</option>
                    <option value="Teamwork">Teamwork</option>
                  </select>
                </div>
              </div>

              <textarea
                required
                rows={2}
                placeholder="Краткое описание"
                value={critDesc}
                onChange={(e) => setCritDesc(e.target.value)}
                className="w-full p-2 border rounded-lg text-xs focus:outline-none"
              />

              <input
                type="text"
                placeholder="Подкритерии проверки союза (разделять запятой)"
                value={critSubLines}
                onChange={(e) => setCritSubLines(e.target.value)}
                className="w-full p-2 border rounded-lg text-xs"
              />

              <div className="flex justify-end gap-2 text-xs pt-1">
                <button type="button" onClick={() => setShowAddCrit(false)} className="px-3.5 py-1.5 border rounded-lg">Отмена</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-600 text-white rounded-lg font-bold">Внедрить</button>
              </div>
            </form>
          )}

          <div className="divide-y divide-slate-150 border rounded-2xl overflow-hidden bg-white">
            {criteria.map(crit => (
              <div key={crit.id} className="p-4 sm:px-6 flex justify-between items-center gap-4 hover:bg-slate-50/50">
                <div>
                  <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                    {crit.level} • {crit.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 mt-1.5">{crit.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{crit.description}</p>
                </div>

                <button
                  onClick={() => onDeleteCriterion(crit.id)}
                  className="p-1.5 border border-rose-100 text-rose-500 hover:bg-rose-50 rounded-xl cursor-pointer"
                  title="Удалить критерий"
                >
                  <Trash2 className="h-4.5 w-4.5" />
                </button>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
