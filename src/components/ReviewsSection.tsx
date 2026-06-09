import React, { useState } from 'react';
import { Company, CompanyReview, UserProfile, GradeLevel } from '../types';
import { 
  Building2, 
  Star, 
  PlusCircle, 
  Check, 
  X, 
  DollarSign, 
  Info,
  ThumbsUp,
  Award
} from 'lucide-react';

interface ReviewsProps {
  currentUser: UserProfile;
  companies: Company[];
  reviews: CompanyReview[];
  onAddReview: (review: CompanyReview) => void;
  onApproveReview?: (reviewId: string) => void;
}

export default function ReviewsSection({
  currentUser,
  companies,
  reviews,
  onAddReview,
  onApproveReview
}: ReviewsProps) {
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>('comp_1');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewPros, setReviewPros] = useState('');
  const [reviewCons, setReviewCons] = useState('');
  const [salaryTransparency, setSalaryTransparency] = useState<'high' | 'medium' | 'low'>('high');
  const [recommend, setRecommend] = useState(true);
  const [anonName, setAnonName] = useState('Анонимный разработчик');

  const handleCreateReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCompanyId || !reviewPros.trim() || !reviewCons.trim()) return;

    const review: CompanyReview = {
      id: 'rev_' + Date.now(),
      companyId: selectedCompanyId,
      createdAt: new Date().toISOString(),
      authorName: anonName,
      authorGrade: currentUser.grade || 'Middle',
      rating: reviewRating,
      pros: reviewPros,
      cons: reviewCons,
      salaryTransparency,
      recommendation: recommend,
      isApproved: currentUser.role === 'admin' ? true : false // Needs moderation by default, but Admins approve immediately
    };

    onAddReview(review);
    setReviewPros('');
    setReviewCons('');
    setShowAddForm(false);
  };

  const selectedCompany = companies.find(c => c.id === selectedCompanyId) || companies[0];
  const companyReviews = reviews.filter(r => r.companyId === selectedCompanyId && r.isApproved);

  // calculate dynamic average rating for active reviews
  const averageRating = companyReviews.length > 0 
    ? (companyReviews.reduce((sum, r) => sum + r.rating, 0) / companyReviews.length).toFixed(1)
    : selectedCompany?.rating.toFixed(1);

  return (
    <div id="reviews_view" className="space-y-6 animate-fade-in py-4 text-left">
      
      {/* Upper Split Grid: Companies list on left, reviews & overview on right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Column: Companies List Selector */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
            <Building2 className="h-4.5 w-4.5 text-blue-600" />
            <span className="text-xs font-bold text-slate-800">Каталог работодателей ({companies.length})</span>
          </div>

          <div id="companies_selector_list" className="space-y-2">
            {companies.map(comp => {
              const isActive = selectedCompanyId === comp.id;
              const count = reviews.filter(r => r.companyId === comp.id && r.isApproved).length;
              return (
                <button
                  key={comp.id}
                  id={`company_opt_${comp.id}`}
                  onClick={() => {
                    setSelectedCompanyId(comp.id);
                    setShowAddForm(false);
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'border-blue-600 bg-blue-50/40 text-blue-800 font-bold'
                      : 'border-slate-200 hover:border-slate-350 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{comp.logo}</span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">{comp.name}</h4>
                      <span className="text-[10px] text-slate-400 block mt-0.5 leading-none">{comp.employeesCount}</span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-xs text-amber-500 font-extrabold leading-none justify-end">
                      <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                      <span>{comp.rating.toFixed(1)}</span>
                    </div>
                    <span className="text-[9px] text-slate-400 block mt-1 leading-none">{count} отзывов</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Company Detailed Tab & reviews feed */}
        <div className="lg:col-span-2 space-y-4">
          
          {selectedCompany && (
            <div id="selected_company_header" className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex justify-between items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-slate-100 text-2xl flex items-center justify-center border shadow-inner">
                    {selectedCompany.logo}
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 leading-none">{selectedCompany.name}</h3>
                    <a 
                      href={selectedCompany.website} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-xs text-blue-600 hover:underline mt-1 block"
                    >
                      {selectedCompany.website}
                    </a>
                  </div>
                </div>

                <div className="text-right bg-slate-50 p-2.5 rounded-xl border border-slate-150 flex items-center gap-3">
                  <div>
                    <span className="block text-[9px] uppercase font-bold text-slate-400">Рейтинг союза</span>
                    <span className="text-xl font-black text-slate-850 block leading-tight">{averageRating} / 5.0</span>
                  </div>
                  <div className="flex text-amber-400">
                    <Star className="h-5 w-5 fill-amber-400" />
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{selectedCompany.description}</p>

              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <span className="text-[11px] text-slate-400">
                  Перед вашим откликом, изучите реальные отзывы команды разработки.
                </span>

                {currentUser.role !== 'guest' && (
                  <button
                    id="add_review_btn"
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="px-4 py-2 bg-blue-650 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm cursor-pointer transition-all"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Написать отзыв о компании
                  </button>
                )}
              </div>
            </div>
          )}

          {/* New Review Submission Card Form */}
          {showAddForm && (
            <form 
              id="review_submission_form" 
              onSubmit={handleCreateReview} 
              className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4"
            >
              <div className="border-b border-slate-100 pb-2">
                <span className="text-[11px] uppercase font-black text-blue-600">Оценить компанию {selectedCompany.name}</span>
                <p className="text-[11px] text-slate-400">Помогите союзу сформировать объективный индекс условий труда. Все отзывы проходят модерацию профсоюзом.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Оценка (1-5 звезд):</label>
                  <select 
                    value={reviewRating} 
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5 - Идеально)</option>
                    <option value={4}>⭐⭐⭐⭐ (4 - Хорошо)</option>
                    <option value={3}>⭐⭐⭐ (3 - Нормально)</option>
                    <option value={2}>⭐⭐ (2 - Слабо)</option>
                    <option value={1}>⭐ (1 - Плохо)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Прозрачность зарплат:</label>
                  <select
                    value={salaryTransparency}
                    onChange={(e) => setSalaryTransparency(e.target.value as any)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                  >
                    <option value="high">Высокая (Все "в белую", без задержек)</option>
                    <option value="medium">Средняя (Бывают мелкие задержки или серые премии)</option>
                    <option value="low">Низкая (Задержки, серые зарплаты)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Подпись автора:</label>
                  <input
                    type="text"
                    required
                    value={anonName}
                    onChange={(e) => setAnonName(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                    placeholder="Анонимный разработчик"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 text-emerald-800">Плюсы развития, стек, процессы:</label>
                <textarea
                  id="review_pros_input"
                  required
                  rows={3}
                  placeholder="Например: Сильный С++, регулярные код-ревью, интересные сетевые задачи на UE5..."
                  value={reviewPros}
                  onChange={(e) => setReviewPros(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-lg text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 text-rose-800">Минусы, кранчи, проблемы:</label>
                <textarea
                  id="review_cons_input"
                  required
                  rows={3}
                  placeholder="Например: Кранчи за неделю перед патчем, слабая документация..."
                  value={reviewCons}
                  onChange={(e) => setReviewCons(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-lg text-xs focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={recommend}
                    onChange={(e) => setRecommend(e.target.checked)}
                    className="h-4.5 w-4.5 text-blue-600 rounded"
                  />
                  Рекомендую эту компанию друзьям
                </label>
              </div>

              {currentUser.role !== 'admin' && (
                <div className="p-3 bg-amber-50 text-amber-800 text-[11px] rounded-lg border border-amber-100 flex gap-1.5 items-start">
                  <Info className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>Ваш отзыв поступит на анонимную проверку к Администраторам Комитета союза для защиты от мокрых бот-накруток и корпоративного спама.</span>
                </div>
              )}

              <div className="flex justify-end gap-2 text-xs pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-650 rounded-lg"
                >
                  Отмена
                </button>
                <button
                  id="submit_review_btn"
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700"
                >
                  Отправить в Комитет
                </button>
              </div>
            </form>
          )}

          {/* List of active verified reviews */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold text-slate-650 uppercase tracking-widest px-1">Отзывы сотрудников ({companyReviews.length})</h4>
            
            {companyReviews.length === 0 ? (
              <div className="bg-white border rounded-2xl py-12 text-center text-slate-400">
                Официальных проверенных отзывов о компании пока нет. Будьте первым!
              </div>
            ) : (
              companyReviews.map(review => (
                <div 
                  key={review.id} 
                  id={`review_card_${review.id}`}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-slate-100 text-slate-650 flex items-center justify-center font-bold text-xs">
                        {review.authorName[0]}
                      </div>
                      <div>
                        <span className="font-bold text-slate-800 text-xs sm:text-sm block leading-none">{review.authorName}</span>
                        <span className="text-[10px] text-slate-400 block mt-1">
                          Грейд в союзе: {review.authorGrade} | {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded border border-amber-100 text-xs font-black">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      <span>{review.rating} / 5</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                    <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100/55 pl-4 text-slate-700 space-y-1">
                      <span className="block text-[10px] font-bold text-emerald-700 uppercase tracking-wide">👍 Плюсы и Стек:</span>
                      <p className="leading-relaxed">{review.pros}</p>
                    </div>

                    <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100/55 pl-4 text-slate-700 space-y-1">
                      <span className="block text-[10px] font-bold text-rose-700 uppercase tracking-wide">👎 Минусы и Кранчи:</span>
                      <p className="leading-relaxed">{review.cons}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-between items-center text-[11px] text-slate-400 gap-2">
                    <div className="flex items-center gap-3">
                      <span>Индекс прозрачности зарплат: 
                        <strong className="text-slate-850 px-1.5 py-0.5 rounded ml-1 bg-slate-100 font-bold">
                          {review.salaryTransparency === 'high' ? 'Высокий' : review.salaryTransparency === 'medium' ? 'Средний' : 'Низкий'}
                        </strong>
                      </span>
                    </div>
                    {review.recommendation ? (
                      <span className="text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                        <Check className="h-3.5 w-3.5" />
                        Рекомендует компанию
                      </span>
                    ) : (
                      <span className="text-rose-700 font-bold bg-rose-50 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                        <X className="h-3.5 w-3.5" />
                        Не рекомендует коллегам
                      </span>
                    )}
                  </div>

                </div>
              ))
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
