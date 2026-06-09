import React, { useState } from 'react';
import { Question, GradeLevel, TestResult } from '../types';
import { 
  ClipboardList, 
  Play, 
  ChevronRight, 
  CheckCircle, 
  AlertCircle, 
  RotateCcw,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Sparkles,
  Award
} from 'lucide-react';

interface EvaluationSectionProps {
  questions: Question[];
  onSaveTestResult: (result: TestResult) => void;
}

export default function EvaluationSection({ questions, onSaveTestResult }: EvaluationSectionProps) {
  const [isTestStarted, setIsTestStarted] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<'all' | 'cpp' | 'blueprints' | 'multiplayer' | 'optimization' | 'rendering'>('all');
  const [selectedLevel, setSelectedLevel] = useState<GradeLevel | 'all'>('all');
  
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [questionId: string]: string }>({});
  const [isTestFinished, setIsTestFinished] = useState(false);
  const [lastResult, setLastResult] = useState<TestResult | null>(null);

  // Filter questions based on selection
  const filteredQuestions = questions.filter(q => {
    const matchesTopic = selectedTopic === 'all' || q.category === selectedTopic;
    const matchesLevel = selectedLevel === 'all' || q.level === selectedLevel;
    return matchesTopic && matchesLevel;
  });

  const activeQuestions = filteredQuestions.slice(0, 5); // Take max 5 for rapid interactive feel

  const startTest = () => {
    if (activeQuestions.length === 0) return;
    setIsTestStarted(true);
    setCurrentQuestionIdx(0);
    setSelectedAnswers({});
    setIsTestFinished(false);
    setLastResult(null);
  };

  const handleSelectAnswer = (optionKey: string) => {
    const activeQuestion = activeQuestions[currentQuestionIdx];
    setSelectedAnswers({
      ...selectedAnswers,
      [activeQuestion.id]: optionKey
    });
  };

  const handleNext = () => {
    if (currentQuestionIdx < activeQuestions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      finishTest();
    }
  };

  const finishTest = () => {
    setIsTestFinished(true);
    setIsTestStarted(false);

    // Calculate score
    let pointsEarned = 0;
    let totalPoints = 0;
    let correctCount = 0;

    activeQuestions.forEach(q => {
      totalPoints += q.points;
      const answer = selectedAnswers[q.id];
      if (answer === q.correctAnswer) {
        pointsEarned += q.points;
        correctCount++;
      }
    });

    const percentageScore = totalPoints > 0 ? Math.round((pointsEarned / totalPoints) * 100) : 0;

    // Estimate suggested grade
    let estimatedGrade: GradeLevel = 'Junior';
    if (percentageScore >= 80) {
      estimatedGrade = selectedLevel !== 'all' ? selectedLevel : 'Senior';
    } else if (percentageScore >= 50) {
      estimatedGrade = 'Middle';
    }

    // Dynamic career recommendations based on wrong questions
    const recommendations: string[] = [];
    const skillsBreakdown = {
      cpp: 30,
      blueprints: 40,
      multiplayer: 30,
      optimization: 30,
      rendering: 30
    } as any;

    activeQuestions.forEach(q => {
      const isCorrect = selectedAnswers[q.id] === q.correctAnswer;
      const change = isCorrect ? 25 : -10;
      skillsBreakdown[q.category] = Math.min(100, Math.max(10, skillsBreakdown[q.category] + change));

      if (!isCorrect) {
        if (q.category === 'cpp') {
          recommendations.push('Повторить макросы рефлексии (UCLASS, UFUNCTION) и управление памятью Unreal.');
        } else if (q.category === 'blueprints') {
          recommendations.push('Изучить разницу между линкованием чертежей (Cast To) и событийно-ориентированными делегатами.');
        } else if (q.category === 'multiplayer') {
          recommendations.push('Изучить принципы NetMulticast, Server RPC и репликацию OnRep функций.');
        } else if (q.category === 'optimization') {
          recommendations.push('Освоить инструменты профайлера Unreal Insights и оптимизировать спагетти на Tick().');
        } else if (q.category === 'rendering') {
          recommendations.push('Разобрать структуру виртуальной геометрии Nanite и основы Lumen глобального освещения.');
        }
      }
    });

    if (recommendations.length === 0) {
      recommendations.push('Отличный результат! Рекомендуем попробовать тесты более высокого уровня и поучаствовать в обсуждениях стандартов грейдинга.');
    }

    const testSummary: TestResult = {
      id: 'res_' + Date.now(),
      date: new Date().toISOString(),
      answers: selectedAnswers,
      score: percentageScore,
      suggestedGrade: estimatedGrade,
      recommendedFocus: recommendations,
      skillsBreakdown
    };

    setLastResult(testSummary);
    onSaveTestResult(testSummary);
  };

  const getTopicLabel = (topic: string) => {
    switch (topic) {
      case 'cpp': return 'Diving C++';
      case 'blueprints': return 'Blueprints Visuals';
      case 'multiplayer': return 'Multiplayer Network';
      case 'optimization': return 'Insights & Optimization';
      case 'rendering': return 'Shaders & Rendering';
      default: return 'Все разделы Unreal Engine';
    }
  };

  return (
    <div id="evaluation_view" className="space-y-6 animate-fade-in py-4">
      
      {/* 1. Welcoming Dashboard & Configuration */}
      {!isTestStarted && !isTestFinished && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Card */}
          <div className="lg:col-span-2 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-6">
            <div className="flex items-start gap-4 pb-4 border-b border-slate-100">
              <div className="p-3 bg-blue-100 rounded-xl text-blue-700">
                <ClipboardList className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900 leading-snug">
                  Центр аттестации и оценки компетенций
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Пройдите автоматический технический аудит, чтобы подтвердить свой грейд и получить верифицированный сертификат в свой профиль.
                </p>
              </div>
            </div>

            {/* Config Selectors */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Выберите тему тестирования:</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {[
                    { id: 'all', name: 'Все разделы' },
                    { id: 'cpp', name: 'C++ & Engine Core' },
                    { id: 'blueprints', name: 'Blueprints Scripting' },
                    { id: 'multiplayer', name: 'Multiplayer Replication' },
                    { id: 'optimization', name: 'Optimization & Insights' },
                    { id: 'rendering', name: 'Rendering & Shaders' }
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTopic(t.id as any)}
                      className={`px-3 py-2 text-left text-xs font-semibold rounded-xl border transition-all ${
                        selectedTopic === t.id
                          ? 'border-blue-600 bg-blue-50 text-blue-800 font-bold'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Выберите целевой уровень:</label>
                <div className="flex gap-2">
                  {[
                    { id: 'all', name: 'Любой уровень' },
                    { id: 'Junior', name: 'Junior' },
                    { id: 'Middle', name: 'Middle' },
                    { id: 'Senior', name: 'Senior' }
                  ].map(lvl => (
                    <button
                      key={lvl.id}
                      onClick={() => setSelectedLevel(lvl.id as any)}
                      className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all ${
                        selectedLevel === lvl.id
                          ? 'border-blue-600 bg-blue-50 text-blue-800 font-bold'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {lvl.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-semibold">
                Доступно вопросов для симуляции: <strong className="text-slate-800">{activeQuestions.length}</strong>
              </span>
              <button
                id="start_test_btn"
                onClick={startTest}
                disabled={activeQuestions.length === 0}
                className="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold text-sm shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Начать аттестацию
                <Play className="h-4 w-4 fill-white" />
              </button>
            </div>
          </div>

          {/* Right Card: Testing tips */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-bold tracking-wider text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full inline-block">
                Как это работает
              </span>
              <h3 className="text-base font-bold text-slate-100">Правила верификации</h3>
              <ul className="space-y-3 text-xs text-slate-400">
                <li className="flex gap-2 items-start">
                  <span className="h-4 w-4 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5">1</span>
                  <span>Аудит состоит из 5 кастомных вопросов соответствующей сложности.</span>
                </li>
                <li className="flex gap-2 items-start">
                  <span className="h-4 w-4 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5">2</span>
                  <span>Здесь проверяется как чисто теоретический С++, так и ситуационные игровые кейсы.</span>
                </li>
                <li className="flex gap-2 items-start">
                  <span className="h-4 w-4 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5">3</span>
                  <span>На основе ответов формируется подробный матричный план обучения.</span>
                </li>
              </ul>
            </div>
            
            <div className="border-t border-slate-800 pt-4 text-[11px] text-slate-500">
              * Раздел "Мой профиль" сохраняет всю историю верификаций для работодателей.
            </div>
          </div>

        </div>
      )}

      {/* 2. Active Test Interactive UI */}
      {isTestStarted && activeQuestions.length > 0 && (
        <div id="active_test_container" className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-md p-6 sm:p-8 space-y-6">
          
          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold text-slate-500">
              <span className="uppercase tracking-wider">Тема: {getTopicLabel(activeQuestions[currentQuestionIdx].category)}</span>
              <span>Вопрос {currentQuestionIdx + 1} из {activeQuestions.length}</span>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-blue-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIdx + 1) / activeQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Text */}
          <div className="space-y-3">
            <span className="px-2.5 py-0.5 text-[9px] uppercase font-bold tracking-wider bg-purple-100 text-purple-700 rounded">
              Уровень: {activeQuestions[currentQuestionIdx].level}
            </span>
            <h3 id="question_text" className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
              {activeQuestions[currentQuestionIdx].text}
            </h3>
          </div>

          {/* Options list */}
          <div className="space-y-2">
            {activeQuestions[currentQuestionIdx].options.map(opt => {
              const questionId = activeQuestions[currentQuestionIdx].id;
              const isSelected = selectedAnswers[questionId] === opt.key;
              return (
                <button
                  key={opt.key}
                  id={`opt_${opt.key}`}
                  onClick={() => handleSelectAnswer(opt.key)}
                  className={`w-full flex items-start gap-4 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/50 shadow-sm ring-1 ring-blue-600'
                      : 'border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <span className={`flex h-6 w-6 items-center justify-center rounded-lg text-xs font-bold flex-shrink-0 transition-colors ${
                    isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {opt.key}
                  </span>
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">{opt.text}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Footer Controls */}
          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button
              id="next_question_btn"
              onClick={handleNext}
              disabled={!selectedAnswers[activeQuestions[currentQuestionIdx].id]}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs sm:text-sm font-bold rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
            >
              {currentQuestionIdx === activeQuestions.length - 1 ? 'Завершить аудит' : 'Следующий вопрос'}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

        </div>
      )}

      {/* 3. Success Report & Personal recommendations */}
      {isTestFinished && lastResult && (
        <div id="test_reporter" className="max-w-3xl mx-auto space-y-6">
          
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex p-3 bg-emerald-50 rounded-full text-emerald-600 mb-1 ring-8 ring-emerald-500/10">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-black text-slate-800 leading-none">Аттестация успешно завершена!</h3>
              <p className="text-xs text-slate-500">Результаты зафиксированы и добавлены в вашу карту компетенций.</p>
            </div>

            {/* Score matrix breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-6 border-b border-slate-100">
              
              <div className="p-4 bg-slate-50 rounded-xl space-y-1.5 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-500">Результат</span>
                <div className="text-3xl font-extrabold text-blue-600">{lastResult.score}%</div>
                <span className="text-xs font-semibold text-slate-700 block">
                  Правильно отвечено на {activeQuestions.filter(q => lastResult.answers[q.id] === q.correctAnswer).length} из {activeQuestions.length} вопросов
                </span>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl space-y-1.5 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-500">Определенный грейд</span>
                <div className="text-2xl font-extrabold text-slate-800">{lastResult.suggestedGrade}</div>
                <span className="text-xs font-semibold text-slate-400 block">
                  по результатам технической симуляции
                </span>
              </div>

            </div>

            {/* AI Custom Growth Recommendations */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold text-blue-600 uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="h-4 w-4" />
                Индивидуальный план развития
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Наш интеллектуальный движок проанализировал ваши неверные ответы и предлагает сфокусироваться на следующих темах для достижения более высокого грейда:
              </p>

              <div className="space-y-2.5">
                {lastResult.recommendedFocus.map((rec, idx) => (
                  <div key={idx} className="flex gap-3 items-start p-3 bg-blue-50/50 rounded-xl border border-blue-100/50">
                    <span className="h-5 w-5 rounded bg-blue-500/10 text-blue-600 flex items-center justify-center text-xs font-bold mt-0.5 flex-shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-xs font-medium text-slate-700 leading-relaxed">{rec}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Test Details & Explanations Review */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-800">Разбор ошибок & Пояснения:</h4>
              <div id="answers_review" className="space-y-4">
                {activeQuestions.map((q, idx) => {
                  const userAnswer = lastResult.answers[q.id];
                  const isCorrect = userAnswer === q.correctAnswer;
                  return (
                    <div key={q.id} className="p-4 rounded-xl border border-slate-150 space-y-2.5 bg-slate-50/30">
                      <div className="flex items-start gap-2.5">
                        {isCorrect ? (
                          <span className="px-2 py-0.5 text-[9px] font-black text-emerald-700 bg-emerald-50 rounded">ВЕРНО</span>
                        ) : (
                          <span className="px-2 py-0.5 text-[9px] font-black text-rose-700 bg-rose-50 rounded">ОШИБКА</span>
                        )}
                        <h5 className="text-xs font-bold text-slate-800 leading-snug">{idx + 1}. {q.text}</h5>
                      </div>
                      
                      <div className="pl-6 space-y-1">
                        <p className="text-[11px] text-slate-500">Ваш ответ: <strong className={isCorrect ? 'text-emerald-700' : 'text-rose-700'}>{userAnswer}</strong></p>
                        {!isCorrect && (
                          <p className="text-[11px] text-slate-500">Правильный ответ: <strong className="text-emerald-700">{q.correctAnswer}</strong></p>
                        )}
                        <div className="bg-white/80 p-2.5 rounded border border-slate-100 text-[10px] text-slate-500 leading-relaxed mt-2.5">
                          <strong>Код-справка:</strong> {q.explanation}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
              <button
                id="reset_test_btn"
                onClick={() => {
                  setIsTestFinished(false);
                  setIsTestStarted(false);
                  setLastResult(null);
                }}
                className="px-5 py-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Пройти другой тест
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
