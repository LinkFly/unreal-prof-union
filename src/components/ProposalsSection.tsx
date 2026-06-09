import React, { useState } from 'react';
import { CriteriaProposal, ProposalComment, UserProfile, GradeLevel } from '../types';
import { 
  ArrowUp, 
  ArrowDown, 
  PlusCircle, 
  MessageCircle, 
  HelpCircle, 
  CheckCircle, 
  XCircle, 
  Clock,
  Sparkles
} from 'lucide-react';

interface ProposalsProps {
  currentUser: UserProfile;
  proposals: CriteriaProposal[];
  onAddProposal: (proposal: CriteriaProposal) => void;
  onVoteProposal: (proposalId: string, type: 'up' | 'down') => void;
  onModerateProposal?: (proposalId: string, status: 'Discussion' | 'Accepted' | 'Rejected', note?: string) => void;
}

export default function ProposalsSection({
  currentUser,
  proposals,
  onAddProposal,
  onVoteProposal,
  onModerateProposal
}: ProposalsProps) {
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newProblem, setNewProblem] = useState('');
  const [newChange, setNewChange] = useState('');
  const [newMaterials, setNewMaterials] = useState('');
  const [targetGrade, setTargetGrade] = useState<GradeLevel>('Middle');

  // Local comments mockup state just for interactive richness
  const [proposalComments, setProposalComments] = useState<{ [propId: string]: ProposalComment[] }>({
    'prop_1': [
      { id: 'pc1', proposalId: 'prop_1', authorName: 'Сергей Кравченко', authorEmail: 'k', content: 'Полностью поддерживаю. В новых вакансиях С++ GAS просят у каждого второго Senior разработчика.', createdAt: '2026-05-29T10:00:00Z' },
      { id: 'pc2', proposalId: 'prop_1', authorName: 'Николай Волков', authorEmail: 'n.volkov@unrealdev.ru', content: 'Думаю, перенести стоит, но плавно, поскольку внедрение GAS на старых проектах не всегда тривиально.', createdAt: '2026-05-30T12:00:00Z' },
    ]
  });
  const [activePropId, setActivePropId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState('');

  const handleCreateProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newProblem.trim() || !newChange.trim()) return;

    const prop: CriteriaProposal = {
      id: 'prop_' + Date.now(),
      title: newTitle,
      problemDescription: newProblem,
      suggestedChange: newChange,
      materials: newMaterials,
      authorName: currentUser.name,
      authorEmail: currentUser.email,
      targetGrade,
      status: 'Pending',
      upvotes: 1,
      downvotes: 0,
      votedBy: { [currentUser.email || '']: 'up' },
      createdAt: new Date().toISOString(),
      commentsCount: 0
    };

    onAddProposal(prop);
    setNewTitle('');
    setNewProblem('');
    setNewChange('');
    setNewMaterials('');
    setShowCreate(false);
  };

  const handleAddComment = (propId: string) => {
    if (!newCommentText.trim()) return;

    const com: ProposalComment = {
      id: 'p_com_' + Date.now(),
      proposalId: propId,
      authorName: currentUser.name,
      authorEmail: currentUser.email || 'guest@unreal.ru',
      content: newCommentText,
      createdAt: new Date().toISOString()
    };

    const currentComments = proposalComments[propId] || [];
    setProposalComments({
      ...proposalComments,
      [propId]: [...currentComments, com]
    });
    setNewCommentText('');
  };

  const statusBadges = {
    Pending: { label: 'Новая инициатива', color: 'bg-amber-100 text-amber-800 border-amber-200' },
    Discussion: { label: 'На обсуждении', color: 'bg-blue-100 text-blue-800 border-blue-200' },
    Accepted: { label: 'Принято советом', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    Rejected: { label: 'Отклонено', color: 'bg-rose-100 text-rose-800 border-rose-200' }
  };

  return (
    <div id="proposals_view" className="space-y-6 animate-fade-in py-4 text-left">
      
      {/* Introduction Card */}
      <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <h2 className="text-xl font-extrabold flex items-center gap-2">
              <Sparkles className="text-blue-400 h-5.5 w-5.5" />
              Коллективное развитие системы грейдов
            </h2>
            <p className="text-slate-300 text-xs mt-1.5 leading-relaxed max-w-2xl">
              Стандарты квалификаций не высечены в камне. Любой подтвержденный эксперт может опубликовать инициативу по улучшению требований к Junior/Middle/Senior/Lead грейдам. Инициативы выносятся на голосование профессионального союза.
            </p>
          </div>
          {currentUser.role !== 'guest' && (
            <button
              id="show_proposal_form_btn"
              onClick={() => setShowCreate(!showCreate)}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 font-bold rounded-xl text-xs sm:text-sm shadow-md cursor-pointer transition-all flex items-center gap-1.5"
            >
              <PlusCircle className="h-4.5 w-4.5" />
              Создать инициативу
            </button>
          )}
        </div>
      </div>

      {/* Creation Drawer Form */}
      {showCreate && (
        <form 
          id="proposal_form" 
          onSubmit={handleCreateProposal} 
          className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4"
        >
          <span className="text-[10px] uppercase font-bold text-blue-600 block">Разместить предложение по изменению стандартов</span>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Заголовок инициативы:</label>
              <input
                id="proposal_title_input"
                type="text"
                required
                placeholder="Что предлагается изменить? Напр.: Включить Docker в Tools грейда Lead"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Для уровня (целевой грейд):</label>
              <select
                value={targetGrade}
                onChange={(e) => setTargetGrade(e.target.value as GradeLevel)}
                className="w-full p-2 border border-slate-200 rounded-lg text-xs"
              >
                <option value="Junior">Junior</option>
                <option value="Middle">Middle</option>
                <option value="Senior">Senior</option>
                <option value="Lead">Lead</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 font-semibold">1. Какую практическую проблему вы обнаружили?</label>
            <textarea
              id="proposal_problem_input"
              required
              rows={3}
              placeholder="Опишите минусы текущего разделения. Напр.: Новички приходят на позицию Lead, не зная основ развертывания серверов..."
              value={newProblem}
              onChange={(e) => setNewProblem(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 font-semibold">2. Предлагаемое изменение (новый критерий):</label>
            <textarea
              id="proposal_change_input"
              required
              rows={3}
              placeholder="Какую строчку конкретно добавить в список обязательных требований..."
              value={newChange}
              onChange={(e) => setNewChange(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 font-semibold">3. Обоснование / Ссылки (опционально):</label>
            <input
              type="text"
              placeholder="Прикрепите стандарты Epic Games, профили крупных вакансий..."
              value={newMaterials}
              onChange={(e) => setNewMaterials(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="px-4 py-2 border border-slate-200 text-slate-650 rounded-lg text-xs cursor-pointer"
            >
              Отмена
            </button>
            <button
              id="save_proposal_btn"
              type="submit"
              className="px-5 py-2 bg-blue-600 text-white font-bold rounded-lg text-xs cursor-pointer"
            >
              Опубликовать на обсуждение
            </button>
          </div>
        </form>
      )}

      {/* Proposals list iterator */}
      <div className="space-y-4">
        {proposals.length === 0 ? (
          <div className="bg-white border rounded-2xl py-12 text-center text-slate-400">
            Нет активных инициатив на голосовании.
          </div>
        ) : (
          proposals.map(prop => {
            const isCommentsOpen = activePropId === prop.id;
            const comList = proposalComments[prop.id] || [];
            const badge = statusBadges[prop.status];

            // check user voting state to style arrows
            const userVote = currentUser.email ? prop.votedBy?.[currentUser.email] : undefined;

            return (
              <div 
                key={prop.id} 
                id={`proposal_card_${prop.id}`}
                className="bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all overflow-hidden"
              >
                <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  
                  {/* Left Column: Voting panel */}
                  <div className="md:col-span-1 flex md:flex-col items-center justify-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100 h-full">
                    <button
                      id={`vote_up_btn_${prop.id}`}
                      onClick={() => onVoteProposal(prop.id, 'up')}
                      disabled={currentUser.role === 'guest'}
                      className={`p-1.5 rounded-lg border hover:bg-white transition-colors cursor-pointer disabled:opacity-50 ${
                        userVote === 'up' ? 'text-emerald-700 bg-emerald-50 border-emerald-200 font-black' : 'text-slate-400 border-slate-100'
                      }`}
                      title="Согласен с изменением"
                    >
                      <ArrowUp className="h-5 w-5" />
                    </button>
                    
                    <span className="text-sm font-extrabold text-slate-800">
                      {(prop.upvotes || 0) - (prop.downvotes || 0)}
                    </span>

                    <button
                      id={`vote_down_btn_${prop.id}`}
                      onClick={() => onVoteProposal(prop.id, 'down')}
                      disabled={currentUser.role === 'guest'}
                      className={`p-1.5 rounded-lg border hover:bg-white transition-colors cursor-pointer disabled:opacity-50 ${
                        userVote === 'down' ? 'text-rose-700 bg-rose-50 border-rose-200 font-black' : 'text-slate-400 border-slate-100'
                      }`}
                      title="Против изменения"
                    >
                      <ArrowDown className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Right Column: Core text & description data */}
                  <div className="md:col-span-11 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${badge.color}`}>
                          {badge.label}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold bg-slate-100 px-2 py-0.5 rounded">
                          Цель: грейд {prop.targetGrade}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        Инициатор: <strong className="text-slate-650">{prop.authorName}</strong> | {new Date(prop.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-base font-bold text-slate-900 leading-snug">{prop.title}</h3>
                      
                      <div className="space-y-1 bg-slate-100/30 p-3 rounded-lg border border-slate-100">
                        <span className="block text-[10px] uppercase font-bold text-rose-700">Практическая проблема:</span>
                        <p className="text-xs text-slate-650 leading-relaxed">{prop.problemDescription}</p>
                      </div>

                      <div className="space-y-1 bg-emerald-50/20 p-3 rounded-lg border border-emerald-100/30">
                        <span className="block text-[10px] uppercase font-bold text-emerald-700">Что предлагается добавить/изменить:</span>
                        <p className="text-xs text-slate-800 leading-relaxed font-medium">{prop.suggestedChange}</p>
                      </div>

                      {prop.materials && (
                        <p className="text-xs text-slate-400 font-medium">Ссылка на обоснование: {prop.materials}</p>
                      )}
                    </div>

                    {/* MODERATOR SPACE (Editable only by Admin role) */}
                    {currentUser.role === 'admin' && (
                      <div id="admin_moderation_card" className="p-4 rounded-xl border border-rose-100 bg-rose-50/20 space-y-3">
                        <span className="text-[10px] font-extrabold text-rose-700 uppercase tracking-wide block">Решение Комитета профсоюза (Панель Администратора)</span>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => onModerateProposal && onModerateProposal(prop.id, 'Accepted', 'Критерий соответствует принятым индустриальным практикам.')}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <CheckCircle className="h-3.5 w-3.5" />
                            Одобрить и встроить в систему грейдов
                          </button>
                          <button
                            onClick={() => onModerateProposal && onModerateProposal(prop.id, 'Discussion', 'Отправлено на доработку и технические прения.')}
                            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Clock className="h-3.5 w-3.5" />
                            Направить на доработку/прения
                          </button>
                          <button
                            onClick={() => onModerateProposal && onModerateProposal(prop.id, 'Rejected', 'Предложение отклонено из-за дублирования критериев.')}
                            className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Отклонить инициативу
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Expandable replies container */}
                    <div className="flex items-center gap-4 pt-2 border-t border-slate-100 text-xs text-slate-500">
                      <button
                        onClick={() => setActivePropId(isCommentsOpen ? null : prop.id)}
                        className="flex items-center gap-1.5 hover:text-slate-900 font-semibold cursor-pointer"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Обсуждение ({comList.length})
                      </button>
                    </div>

                  </div>
                </div>

                {/* Expanded inner comment drawer */}
                {isCommentsOpen && (
                  <div className="bg-slate-50 p-4 border-t border-slate-100 space-y-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block px-1">Мнения участников ({comList.length})</span>
                    
                    <div className="space-y-2.5">
                      {comList.map(com => (
                        <div key={com.id} className="bg-white border rounded-xl p-3 text-xs space-y-1">
                          <div className="flex justify-between font-bold text-slate-700 text-[11px]">
                            <span>{com.authorName}</span>
                            <span className="text-slate-400 font-normal">{new Date(com.createdAt).toLocaleDateString()}</span>
                          </div>
                          <p className="text-slate-650 leading-snug">{com.content}</p>
                        </div>
                      ))}
                    </div>

                    {currentUser.role !== 'guest' && (
                      <div className="flex gap-2 pt-2">
                        <input
                          type="text"
                          placeholder="Ваш аргумент за или против критерия..."
                          value={newCommentText}
                          onChange={(e) => setNewCommentText(e.target.value)}
                          className="flex-1 px-3 py-2 border border-slate-200 bg-white rounded-xl text-xs"
                        />
                        <button
                          onClick={() => handleAddComment(prop.id)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 cursor-pointer"
                        >
                          Комментировать
                        </button>
                      </div>
                    )}
                  </div>
                )}

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
