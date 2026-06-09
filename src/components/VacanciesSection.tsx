import React, { useState } from 'react';
import { Vacancy, Company, UserProfile, GradeLevel } from '../types';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  DollarSign, 
  PlusCircle, 
  Check, 
  Send,
  Users,
  Building2,
  Trash2
} from 'lucide-react';

interface VacanciesProps {
  currentUser: UserProfile;
  companies: Company[];
  vacancies: Vacancy[];
  onAddVacancy: (vacancy: Vacancy) => void;
  onApplyToVacancy: (vacancyId: string, email: string) => void;
  onDeleteVacancy?: (id: string) => void;
}

export default function VacanciesSection({
  currentUser,
  companies,
  vacancies,
  onAddVacancy,
  onApplyToVacancy,
  onDeleteVacancy
}: VacanciesProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Filtering states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel | 'all'>('all');
  const [selectedRemote, setSelectedRemote] = useState<'all' | 'remote' | 'office' | 'hybrid'>('all');
  const [minSalary, setMinSalary] = useState<number>(0);

  // New vacancy form states
  const [newTitle, setNewTitle] = useState('');
  const [targetGrade, setTargetGrade] = useState<GradeLevel>('Middle');
  const [salaryMin, setSalaryMin] = useState<number>(120000);
  const [salaryMax, setSalaryMax] = useState<number>(200000);
  const [remoteSetup, setRemoteSetup] = useState<'remote' | 'office' | 'hybrid'>('remote');
  const [country, setCountry] = useState('Россия');
  const [city, setCity] = useState('Москва');
  const [desc, setDesc] = useState('');
  const [stackStr, setStackStr] = useState('C++, Blueprints, Multiplayer');
  const [selectedCompanyId, setSelectedCompanyId] = useState(companies[0]?.id || 'comp_1');

  const handlePostVacancy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !desc.trim()) return;

    const chosenCompany = companies.find(c => c.id === selectedCompanyId) || companies[0];

    const vacancy: Vacancy = {
      id: 'vac_' + Date.now(),
      companyId: selectedCompanyId,
      companyName: chosenCompany.name,
      title: newTitle,
      grade: targetGrade,
      salaryMin: salaryMin || undefined,
      salaryMax: salaryMax || undefined,
      salaryCurrency: '₽',
      remote: remoteSetup,
      country,
      city,
      description: desc,
      stack: stackStr.split(',').map(s => s.trim()).filter(s => s.length > 0),
      createdAt: new Date().toISOString(),
      applicantsCount: 0,
      appliedEmails: []
    };

    onAddVacancy(vacancy);
    setNewTitle('');
    setDesc('');
    setShowAddForm(false);
  };

  const filteredVacancies = vacancies.filter(v => {
    const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          v.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          v.stack.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesGrade = selectedGrade === 'all' || v.grade === selectedGrade;
    const matchesRemote = selectedRemote === 'all' || v.remote === selectedRemote;
    const matchesSalary = !minSalary || (v.salaryMax ? v.salaryMax >= minSalary : true);

    return matchesSearch && matchesGrade && matchesRemote && matchesSalary;
  });

  return (
    <div id="vacancies_view" className="space-y-6 animate-fade-in py-4 text-left">
      
      {/* Upper Panel: Job Search bar and controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-4 border-b border-slate-100">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          <input
            id="vacancy_search"
            type="text"
            placeholder="Поиск вакансий по должности, компании или технологиям..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
          />
        </div>

        {/* If Employer or Admin, allow publishing new hiring position */}
        {(currentUser.role === 'employer' || currentUser.role === 'admin') && (
          <button
            id="publish_vacancy_btn"
            onClick={() => setShowAddForm(!showAddForm)}
            className="w-full md:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm shadow-blue-500/10 cursor-pointer"
          >
            <PlusCircle className="h-4.5 w-4.5" />
            Разместить новую вакансию
          </button>
        )}
      </div>

      {/* Creation form container */}
      {showAddForm && (
        <form 
          id="vacancy_creation_form" 
          onSubmit={handlePostVacancy} 
          className="bg-white border p-5 rounded-2xl shadow-sm space-y-4"
        >
          <span className="text-[10px] uppercase font-bold text-blue-600 block">Разместить вакансию Unreal Engine</span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Компания-работодатель:</label>
              <select
                value={selectedCompanyId}
                onChange={(e) => setSelectedCompanyId(e.target.value)}
                className="w-full p-2 border rounded-lg text-xs"
              >
                {companies.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Название открытой вакансии:</label>
              <input
                id="vacancy_title_input"
                type="text"
                required
                placeholder="Напр.: Lead C++ Programmer (Core Gameplay)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg text-xs sm:text-sm focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Уровень грейда:</label>
              <select
                value={targetGrade}
                onChange={(e) => setTargetGrade(e.target.value as GradeLevel)}
                className="w-full p-2 border rounded-lg text-xs"
              >
                <option value="Junior">Junior</option>
                <option value="Middle">Middle</option>
                <option value="Senior">Senior</option>
                <option value="Lead">Lead</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Формат работы:</label>
              <select
                value={remoteSetup}
                onChange={(e) => setRemoteSetup(e.target.value as any)}
                className="w-full p-2 border rounded-lg text-xs"
              >
                <option value="remote">Удаленка (Remote)</option>
                <option value="hybrid">Гибридный формат</option>
                <option value="office">Полный офис</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Мин. Зарплата (₽):</label>
              <input
                type="number"
                value={salaryMin}
                onChange={(e) => setSalaryMin(Number(e.target.value))}
                className="w-full p-2 border rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Макс. Зарплата (₽):</label>
              <input
                type="number"
                value={salaryMax}
                onChange={(e) => setSalaryMax(Number(e.target.value))}
                className="w-full p-2 border rounded-lg text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Страна лоцирования:</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full p-2 border rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Город:</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full p-2 border rounded-lg text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Описание обязанностей и требований:</label>
            <textarea
              id="vacancy_desc_input"
              required
              rows={4}
              placeholder="Подробно опишите стек, ожидаемые фичи билда и условия работы..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full p-2.5 border rounded-lg text-xs focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Технологии (через запятую):</label>
            <input
              type="text"
              value={stackStr}
              onChange={(e) => setStackStr(e.target.value)}
              className="w-full p-2 border rounded-lg text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 text-xs pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 border rounded-lg"
            >
              Отмена
            </button>
            <button
              id="submit_vacancy_btn"
              type="submit"
              className="px-5 py-2 bg-blue-600 text-white font-bold rounded-lg"
            >
              Разместить вакансию
            </button>
          </div>
        </form>
      )}

      {/* Main split grid: filter controls vs vacancies list */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Filters Panel sidebar */}
        <div className="bg-white border rounded-2xl p-4 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-2.5 flex items-center gap-2">
            <Search className="h-4 w-4 text-blue-600" />
            <span className="text-xs font-bold text-slate-800">Фильтры вакансий</span>
          </div>

          {/* Grade level filter */}
          <div className="space-y-1.5">
            <label className="block text-[10px] uppercase font-bold text-slate-400">Уровень специалиста</label>
            <div className="flex flex-col gap-1">
              {['all', 'Junior', 'Middle', 'Senior', 'Lead'].map(g => (
                <button
                  key={g}
                  onClick={() => setSelectedGrade(g as any)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                    selectedGrade === g
                      ? 'bg-blue-50 text-blue-700 font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {g === 'all' ? 'Любой грейд' : g}
                </button>
              ))}
            </div>
          </div>

          {/* Format filter */}
          <div className="space-y-1.5 pt-2 border-t border-slate-50">
            <label className="block text-[10px] uppercase font-bold text-slate-400">Формат работы</label>
            <div className="flex flex-col gap-1">
              {[
                { id: 'all', name: 'Все форматы' },
                { id: 'remote', name: 'Только удаленка' },
                { id: 'hybrid', name: 'Гибридный формат' },
                { id: 'office', name: 'Полный офис' },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setSelectedRemote(f.id as any)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                    selectedRemote === f.id
                      ? 'bg-blue-50 text-blue-700 font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          {/* Salary Slider filter */}
          <div className="space-y-1.5 pt-2 border-t border-slate-50">
            <label className="block text-[10px] uppercase font-bold text-slate-400">Мин. планка зарплаты</label>
            <div className="space-y-1">
              <input
                type="range"
                min={0}
                max={400000}
                step={20000}
                value={minSalary}
                onChange={(e) => setMinSalary(Number(e.target.value))}
                className="w-full text-blue-600 accent-blue-650"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                <span>Любая</span>
                <span>от {minSalary.toLocaleString()} ₽</span>
              </div>
            </div>
          </div>
        </div>

        {/* Vacancies Feed lists iterator */}
        <div className="lg:col-span-3 space-y-4">
          {filteredVacancies.length === 0 ? (
            <div className="bg-white border rounded-2xl py-12 text-center text-slate-400">
              По заданным фильтрам предложений работы не найдено. Попробуйте сбросить параметры.
            </div>
          ) : (
            filteredVacancies.map(vac => {
              const applied = currentUser.email && vac.appliedEmails?.includes(currentUser.email);
              const isOwner = currentUser.role === 'admin' || (currentUser.role === 'employer' && currentUser.bio?.includes(vac.companyName));

              return (
                <div 
                  key={vac.id} 
                  id={`vacancy_card_${vac.id}`}
                  className="bg-white border border-slate-200 hover:border-slate-350 rounded-2xl p-5 sm:p-6 shadow-sm transition-all flex flex-col md:flex-row justify-between gap-6"
                >
                  
                  {/* Left Column values: Job Details */}
                  <div className="flex-grow space-y-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] uppercase font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                        Грейд: {vac.grade}
                      </span>
                      <span className="text-[10px] uppercase font-bold bg-slate-100 text-slate-650 px-2 py-0.5 rounded">
                        {vac.remote === 'remote' ? 'Удаленка' : vac.remote === 'hybrid' ? 'Гибрид' : 'Офис'}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight flex items-center gap-2">
                        {vac.title}
                      </h3>
                      
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-bold">
                        <Building2 className="h-4 w-4 text-slate-400" />
                        <span>{vac.companyName}</span>
                        <span className="text-slate-300">•</span>
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        <span>{vac.country}, {vac.city}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-505 leading-relaxed">{vac.description}</p>

                    {/* Stack buttons */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {vac.stack.map((stk, i) => (
                        <span key={i} className="text-[10px] font-semibold text-slate-600 bg-slate-50 border px-2.5 py-0.5 rounded-md">
                          {stk}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Actions & Salary tag */}
                  <div className="flex flex-col justify-between items-end md:w-56 text-right">
                    <div className="space-y-1 bg-slate-100/40 p-3 rounded-xl border border-slate-100 w-full text-center md:text-right">
                      <span className="block text-[9px] uppercase font-bold text-slate-400">Предлагаемая компенсация</span>
                      <span className="text-sm sm:text-base font-black text-blue-800 block">
                        {vac.salaryMin && vac.salaryMax 
                          ? `${vac.salaryMin.toLocaleString()} – ${vac.salaryMax.toLocaleString()} ${vac.salaryCurrency}`
                          : vac.salaryMin 
                            ? `от ${vac.salaryMin.toLocaleString()} ${vac.salaryCurrency}`
                            : 'Договорная'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-4 md:mt-0 w-full justify-end">
                      {isOwner && onDeleteVacancy && (
                        <button
                          onClick={() => onDeleteVacancy(vac.id)}
                          className="p-2 border border-rose-100 text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                          title="Удалить вакансию"
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      )}

                      {/* Display job application status */}
                      {applied ? (
                        <span className="w-full md:w-auto px-4 py-2.5 rounded-xl border border-emerald-250 bg-emerald-50 text-emerald-800 font-bold text-xs inline-flex items-center justify-center gap-1.5 animate-pulse">
                          <Check className="h-4.5 w-4.5" />
                          Отклик отправлен!
                        </span>
                      ) : (
                        currentUser.role === 'developer' && (
                          <button
                            id={`apply_btn_${vac.id}`}
                            onClick={() => onApplyToVacancy(vac.id, currentUser.email)}
                            className="w-full md:w-auto px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Send className="h-3.5 w-3.5" />
                            Откликнуться
                          </button>
                        )
                      )}
                    </div>
                  </div>

                </div>
              );
            })
          )}
        </div>

      </div>

    </div>
  );
}
