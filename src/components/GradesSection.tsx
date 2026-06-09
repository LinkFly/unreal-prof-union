import React, { useState } from 'react';
import { 
  GradeCriterion, 
  GradeLevel 
} from '../types';
import { 
  CheckCircle, 
  Award, 
  HelpCircle, 
  TrendingUp, 
  CheckSquare, 
  Square,
  BookOpen,
  GitBranch,
  Terminal,
  Layers,
  Users
} from 'lucide-react';

interface GradesSectionProps {
  criteria: GradeCriterion[];
}

export default function GradesSection({ criteria }: GradesSectionProps) {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>('Middle');
  const [completedCriteriaIds, setCompletedCriteriaIds] = useState<string[]>(['crit_jun_1', 'crit_jun_2', 'crit_jun_3']);

  const gradeDetails = {
    Junior: {
      title: 'Junior Developer',
      salaryRange: '70k – 110k ₽',
      experience: '0.5 – 2 года',
      focus: 'Базовая разработка по четким инструкциям',
      fullDescription: 'Младший специалист, способный писать простую игровую логику на С++ и Blueprints под руководством опытных коллег, работать с ветками Git и закрывать рутинные таски.'
    },
    Middle: {
      title: 'Middle Developer',
      salaryRange: '150k – 230k ₽',
      experience: '2 – 4 года',
      focus: 'Самостоятельная разработка фич и сетевая репликация',
      fullDescription: 'Основной двигатель разработки. Самостоятельно проектирует локальные подсистемы, работает с сетевой репликацией (мультиплеером), пишет юнит-тесты и проводит качественный код-ревью в команде.'
    },
    Senior: {
      title: 'Senior Developer',
      salaryRange: '250k – 380k ₽',
      experience: '4 – 7 лет',
      focus: 'Архитектурные решения, оптимизация и наставничество',
      fullDescription: 'Эксперт, отвечающий за выбор систем архитектоники игры (плагинов ИИ, Gameplay Ability System), нахождение просадок по памяти и процессору через Unreal Insights и обучение младших сотрудников.'
    },
    Lead: {
      title: 'Lead Developer / Architect',
      salaryRange: '400k+ ₽',
      experience: '7+ лет',
      focus: 'Техническое лидерство, планирование и инфраструктура сборки',
      fullDescription: 'Определяет технический вектор технологических решений студии, координирует CI/CD автоматизацию, настраивает масштабный деплой выделенных игровых серверов и организует эффективные пайплайны.'
    }
  };

  const filteredCriteria = criteria.filter(c => c.level === selectedGrade);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Language': return <Terminal className="h-4.5 w-4.5 text-blue-500" />;
      case 'Core': return <BookOpen className="h-4.5 w-4.5 text-emerald-500" />;
      case 'Tools': return <GitBranch className="h-4.5 w-4.5 text-indigo-500" />;
      case 'Architecture': return <Layers className="h-4.5 w-4.5 text-violet-500" />;
      case 'Teamwork': return <Users className="h-4.5 w-4.5 text-amber-500" />;
      default: return <HelpCircle className="h-4.5 w-4.5 text-slate-500" />;
    }
  };

  const toggleCriterion = (id: string) => {
    if (completedCriteriaIds.includes(id)) {
      setCompletedCriteriaIds(completedCriteriaIds.filter(cid => cid !== id));
    } else {
      setCompletedCriteriaIds([...completedCriteriaIds, id]);
    }
  };

  // Math calculation for current grade completion
  const currentGradeCriteria = criteria.filter(c => c.level === selectedGrade);
  const totalSubcriteriaCount = currentGradeCriteria.reduce((sum, c) => sum + c.details.length, 0);
  
  // Calculate completed details for this grade
  let completedSubCount = 0;
  currentGradeCriteria.forEach(c => {
    if (completedCriteriaIds.includes(c.id)) {
      completedSubCount += c.details.length;
    }
  });

  const completionPercentage = totalSubcriteriaCount > 0 
    ? Math.round((completedSubCount / totalSubcriteriaCount) * 100) 
    : 0;

  return (
    <div id="grades_view" className="space-y-8 animate-fade-in py-4">
      {/* Grade Selector Row */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900 text-white rounded-2xl p-6 shadow-xl">
        <div>
          <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <Award className="h-6 w-6 text-blue-400" />
            Уровни Квалификации Unreal Engine
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Критерии оценки сформированы на основе требований ведущих игровых и инфраструктурных студий.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full md:w-auto">
          {(['Junior', 'Middle', 'Senior', 'Lead'] as GradeLevel[]).map(lvl => (
            <button
              key={lvl}
              id={`selector_grade_${lvl}`}
              onClick={() => setSelectedGrade(lvl)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                selectedGrade === lvl
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-750'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Grade Info Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Card: Summary details */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          <div>
            <span className="text-[10px] uppercase font-extrabold tracking-wider text-blue-600">Грейд-Досье</span>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{gradeDetails[selectedGrade].title}</h3>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              {gradeDetails[selectedGrade].fullDescription}
            </p>
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-medium">Ориентир зарплаты:</span>
              <span className="font-bold text-slate-900 bg-blue-50 px-2 py-1 rounded text-[11px] text-blue-700">
                {gradeDetails[selectedGrade].salaryRange}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-medium">Требуемый стаж:</span>
              <span className="font-bold text-slate-900">
                {gradeDetails[selectedGrade].experience}
              </span>
            </div>
            <div className="flex justify-between items-start text-xs">
              <span className="text-slate-500 font-medium whitespace-nowrap mr-2">Основной фокус:</span>
              <span className="font-semibold text-slate-800 text-right">
                {gradeDetails[selectedGrade].focus}
              </span>
            </div>
          </div>

          {/* Dynamic Checklist Tracker */}
          <div className="border-t border-slate-100 pt-4 space-y-3 bg-slate-50/50 p-4 rounded-xl">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">Интерактивный чек-лист</span>
            <p className="text-[11px] text-slate-500">Отметьте изученные разделы справа, чтобы рассчитать процент соответствия грейду:</p>
            
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span>Соответствие уровню:</span>
                <span className="text-blue-600">{completionPercentage}%</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>
            <span className="text-[9px] text-slate-400 block text-center">
              * Для подтверждения грейда пройдите тест в панели квалификаций
            </span>
          </div>

        </div>

        {/* Right side: Detailed Criteria Columns grouped by Categories */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            Обязательные компетенции и стандарты ({filteredCriteria.length})
          </h3>

          <div className="space-y-4">
            {filteredCriteria.map(criterion => {
              const isChecked = completedCriteriaIds.includes(criterion.id);
              return (
                <div 
                  key={criterion.id} 
                  id={`criterion_card_${criterion.id}`}
                  onClick={() => toggleCriterion(criterion.id)}
                  className={`border rounded-xl p-5 bg-white shadow-sm transition-all duration-200 cursor-pointer ${
                    isChecked 
                      ? 'border-blue-200 bg-blue-50/10' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        {isChecked ? (
                          <CheckSquare className="h-5 w-5 text-blue-600" />
                        ) : (
                          <Square className="h-5 w-5 text-slate-300 group-hover:text-slate-400" />
                        )}
                      </div>
                      <div>
                        {/* Tags */}
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full">
                            {getCategoryIcon(criterion.category)}
                            {criterion.category}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900 mt-2 leading-none">{criterion.title}</h4>
                        <p className="text-xs text-slate-500 mt-1 leading-snug">{criterion.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Criteria Bullet Point Details */}
                  <div className="mt-4 pl-8 border-l border-slate-150 space-y-2">
                    {criterion.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-500/80 flex-shrink-0" />
                        <span className="leading-relaxed">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
