import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import GradesSection from './components/GradesSection';
import EvaluationSection from './components/EvaluationSection';
import CommunitySection from './components/CommunitySection';
import ProposalsSection from './components/ProposalsSection';
import ReviewsSection from './components/ReviewsSection';
import VacanciesSection from './components/VacanciesSection';
import AdminSection from './components/AdminSection';
import ProfileSection from './components/ProfileSection';

import { 
  UserProfile, 
  GradeCriterion, 
  Question, 
  ForumPost, 
  ForumComment, 
  CriteriaProposal, 
  Company, 
  CompanyReview, 
  Vacancy, 
  AppNotification, 
  PlatformStats,
  TestResult
} from './types';

import { 
  INITIAL_USER, 
  MOCK_COMPANY_USER, 
  MOCK_ADMIN_USER, 
  GRADE_CRITERIA_DATA, 
  MOCK_QUESTIONS, 
  FORUM_POSTS_DATA, 
  FORUM_COMMENTS_DATA, 
  INITIAL_PROPOSALS, 
  MOCK_COMPANIES, 
  MOCK_COMPANY_REVIEWS, 
  MOCK_VACANCIES 
} from './data';

import { 
  HelpCircle, 
  FolderGit, 
  Sparkles,
  GitBranch,
  Search,
  CheckCircle,
  Briefcase,
  Users
} from 'lucide-react';

export default function App() {
  // --- Navigation active tab state ---
  const [activeTab, setActiveTab] = useState<string>('grades');

  // --- Database states synced from SQLite backend ---
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_USER);
  const [criteria, setCriteria] = useState<GradeCriterion[]>(GRADE_CRITERIA_DATA);
  const [forumPosts, setForumPosts] = useState<ForumPost[]>(FORUM_POSTS_DATA);
  const [comments, setComments] = useState<ForumComment[]>(FORUM_COMMENTS_DATA);
  const [proposals, setProposals] = useState<CriteriaProposal[]>(INITIAL_PROPOSALS);
  const [companies, setCompanies] = useState<Company[]>(MOCK_COMPANIES);
  const [reviews, setReviews] = useState<CompanyReview[]>(MOCK_COMPANY_REVIEWS);
  const [vacancies, setVacancies] = useState<Vacancy[]>(MOCK_VACANCIES);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [evaluationHistory, setEvaluationHistory] = useState<TestResult[]>([]);
  const [usersList, setUsersList] = useState<UserProfile[]>([INITIAL_USER, MOCK_COMPANY_USER, MOCK_ADMIN_USER]);

  // Method to fetch the latest shared live data from standard sqlite backend
  const reloadAllData = async (userIdToSelect?: string) => {
    try {
      const resp = await fetch('/api/all-data');
      if (resp.ok) {
        const payload = await resp.json();
        if (payload.criteria) setCriteria(payload.criteria);
        if (payload.forumPosts) setForumPosts(payload.forumPosts);
        if (payload.comments) setComments(payload.comments);
        if (payload.proposals) setProposals(payload.proposals);
        if (payload.companies) setCompanies(payload.companies);
        if (payload.reviews) setReviews(payload.reviews);
        if (payload.vacancies) setVacancies(payload.vacancies);
        if (payload.notifications) setNotifications(payload.notifications);
        if (payload.evaluationHistory) setEvaluationHistory(payload.evaluationHistory);
        if (payload.usersList) {
          setUsersList(payload.usersList);
          
          // Select active user based on browser's chosen ID
          const activeId = userIdToSelect || localStorage.getItem('up_active_user_id') || 'usr_1';
          const match = payload.usersList.find((u: any) => u.id === activeId);
          if (match) {
            setCurrentUser(match);
          } else if (activeId === 'usr_guest') {
            setCurrentUser({ id: 'usr_guest', name: 'Наблюдатель', email: '', role: 'guest' });
          } else if (payload.usersList.length > 0) {
            setCurrentUser(payload.usersList[0]);
          }
        }
      }
    } catch (e) {
      console.error('Failed to sync state from database API:', e);
    } finally {
      setIsLoading(false);
    }
  };

  // Perform initial synchronization on boot
  useEffect(() => {
    reloadAllData();
  }, []);

  // Helper selector handlers
  const handleRoleChange = (role: 'developer' | 'employer' | 'admin' | 'guest') => {
    let targetId = 'usr_1';
    if (role === 'employer') targetId = 'usr_2';
    else if (role === 'admin') targetId = 'usr_3';
    else if (role === 'guest') targetId = 'usr_guest';

    localStorage.setItem('up_active_user_id', targetId);
    
    // Switch client session instantly while requesting latest records from DB
    const found = usersList.find(u => u.id === targetId);
    if (found) {
      setCurrentUser(found);
    } else if (role === 'guest') {
      setCurrentUser({ id: 'usr_guest', name: 'Наблюдатель', email: '', role: 'guest' });
    }

    const allowedTabs: { [key: string]: string[] } = {
      guest: ['grades', 'community', 'proposals', 'reviews', 'vacancies'],
      developer: ['grades', 'evaluation', 'profile', 'community', 'proposals', 'reviews', 'vacancies'],
      employer: ['grades', 'profile', 'community', 'reviews', 'vacancies'],
      admin: ['grades', 'evaluation', 'profile', 'community', 'proposals', 'reviews', 'vacancies', 'admin']
    };

    if (!allowedTabs[role].includes(activeTab)) {
      setActiveTab('grades');
    }

    // Refresh live profile metrics
    reloadAllData(targetId);
  };

  const handleMarkNotificationRead = async (notifId: string) => {
    // Optimistic UI state update
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, isRead: true } : n));
    try {
      await fetch(`/api/notifications/${notifId}/read`, { method: 'POST' });
      reloadAllData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleClearNotifications = async () => {
    setNotifications([]);
    try {
      await fetch('/api/notifications/clear', { method: 'POST' });
      reloadAllData();
    } catch (e) {
      console.error(e);
    }
  };

  // --- Assessment evaluation actions ---
  const handleSaveTestResult = async (result: TestResult) => {
    try {
      // 1. Submit progress scoring logs to database
      await fetch('/api/evaluation/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result)
      });

      // 2. Synchronize qualification grade up onto active candidate user record
      const updatedSkills = {
        cpp: result.skillsBreakdown.cpp || 50,
        blueprints: result.skillsBreakdown.blueprints || 60,
        multiplayer: result.skillsBreakdown.multiplayer || 50,
        optimization: result.skillsBreakdown.optimization || 40,
        rendering: result.skillsBreakdown.rendering || 40,
        gameplaySystems: Math.round(((result.skillsBreakdown.cpp || 50) + (result.skillsBreakdown.blueprints || 60)) / 2)
      };

      await fetch(`/api/users/${currentUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade: result.suggestedGrade,
          skills: updatedSkills
        })
      });

      await reloadAllData(currentUser.id);
    } catch (e) {
      console.error('Failed to submit evaluation pass info:', e);
    }
  };

  // --- Forum Actions ---
  const handleAddPost = async (post: ForumPost) => {
    try {
      await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post)
      });
      reloadAllData();
    } catch (e) {
      console.error('Failed to publish forum post:', e);
    }
  };

  const handleAddComment = async (comment: ForumComment) => {
    try {
      await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(comment)
      });
      reloadAllData();
    } catch (e) {
      console.error('Failed to publish forum comment:', e);
    }
  };

  const handleMarkCommentUseful = async (commentId: string) => {
    try {
      await fetch(`/api/comments/${commentId}/useful`, { method: 'POST' });
      reloadAllData();
    } catch (e) {
      console.error('Failed mark useful comment:', e);
    }
  };

  const handleLikePost = async (postId: string) => {
    if (!currentUser.email) return; 

    try {
      await fetch(`/api/posts/${postId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: currentUser.email })
      });
      reloadAllData();
    } catch (e) {
      console.error('Failed like toggler:', e);
    }
  };

  // --- Proposals Actions ---
  const handleAddProposal = async (prop: CriteriaProposal) => {
    try {
      await fetch('/api/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prop)
      });
      reloadAllData();
    } catch (e) {
      console.error('Failed proposal creation:', e);
    }
  };

  const handleVoteProposal = async (proposalId: string, type: 'up' | 'down') => {
    if (!currentUser.email) return;

    try {
      await fetch(`/api/proposals/${proposalId}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: currentUser.email, type })
      });
      reloadAllData();
    } catch (e) {
      console.error('Failed voting proposal:', e);
    }
  };

  const handleModerateProposalByAdmin = async (proposalId: string, status: 'Discussion' | 'Accepted' | 'Rejected', note?: string) => {
    try {
      await fetch(`/api/proposals/${proposalId}/moderate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, note })
      });
      reloadAllData();
    } catch (e) {
      console.error('Failed moderate proposal:', e);
    }
  };

  // --- Employer Company Reviews Actions ---
  const handleAddReview = async (review: CompanyReview) => {
    try {
      await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(review)
      });
      reloadAllData();
    } catch (e) {
      console.error('Failed submit company review:', e);
    }
  };

  const handleApproveReview = async (reviewId: string) => {
    try {
      await fetch(`/api/reviews/${reviewId}/approve`, { method: 'POST' });
      reloadAllData();
    } catch (e) {
      console.error('Failed review approval:', e);
    }
  };

  // --- Vacancies Actions ---
  const handleAddVacancy = async (vacancy: Vacancy) => {
    try {
      await fetch('/api/vacancies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vacancy)
      });
      reloadAllData();
    } catch (e) {
      console.error('Failed publication vacancy:', e);
    }
  };

  const handleApplyToVacancy = async (vacancyId: string, email: string) => {
    try {
      await fetch(`/api/vacancies/${vacancyId}/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      reloadAllData();
    } catch (e) {
      console.error('Failed apply vacancy:', e);
    }
  };

  const handleDeleteVacancyByOwner = async (id: string) => {
    try {
      await fetch(`/api/vacancies/${id}`, { method: 'DELETE' });
      reloadAllData();
    } catch (e) {
      console.error('Failed deletion vacancy:', e);
    }
  };

  // --- Admin back-office modifications ---
  const handleModifyUserAdmin = async (userId: string, updates: Partial<UserProfile>) => {
    try {
      await fetch(`/api/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      reloadAllData(currentUser.id);
    } catch (e) {
      console.error('Failed modify user admin:', e);
    }
  };

  const handleAddCriterionByAdmin = async (cri: GradeCriterion) => {
    try {
      await fetch('/api/criteria', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cri)
      });
      reloadAllData();
    } catch (e) {
      console.error('Failed adding criteria:', e);
    }
  };

  const handleDeleteCriterionByAdmin = async (id: string) => {
    try {
      await fetch(`/api/criteria/${id}`, { method: 'DELETE' });
      reloadAllData();
    } catch (e) {
      console.error('Failed deletion criteria:', e);
    }
  };

  const handleUpdateBioProfile = async (bio: string, techs: string) => {
    try {
      const technologies = techs.split(',').map(t => t.trim()).filter(t => t.length > 0);
      await fetch(`/api/users/${currentUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bio, technologies })
      });
      reloadAllData(currentUser.id);
    } catch (e) {
      console.error('Failed update bio:', e);
    }
  };

  // Math calculated aggregate statistics values
  const systemStats: PlatformStats = {
    developersCount: usersList.filter(u => u.role === 'developer').length + 5,
    employersCount: usersList.filter(u => u.role === 'employer').length + 2,
    testsPassed: evaluationHistory.length + 104,
    activeProposals: proposals.length,
    companiesCount: companies.length,
    vacanciesCount: vacancies.length
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-650 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest animate-pulse">Синхронизация с базой союза...</p>
        </div>
      </div>
    );
  }

  return (
    <div id="unreal_app_container" className="min-h-screen bg-slate-50/50 flex flex-col font-sans text-slate-800 antialiased selection:bg-blue-600 selection:text-white">
      
      {/* Header element with Switcher & notifies */}
      <Header
        currentUser={currentUser}
        onChangeUserRole={handleRoleChange}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
        onClearNotifications={handleClearNotifications}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Container contents */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 mb-12">
        <div className="space-y-6">
          
          {/* Active Tab View routers */}
          {activeTab === 'grades' && (
            <GradesSection criteria={criteria} />
          )}

          {activeTab === 'evaluation' && (
            <EvaluationSection 
              questions={MOCK_QUESTIONS}
              onSaveTestResult={handleSaveTestResult} 
            />
          )}

          {activeTab === 'profile' && (
            <ProfileSection 
              currentUser={currentUser}
              evaluationHistory={evaluationHistory}
              vacancies={vacancies}
              onUpdateBio={handleUpdateBioProfile}
            />
          )}

          {activeTab === 'community' && (
            <CommunitySection 
              currentUser={currentUser}
              posts={forumPosts}
              comments={comments}
              onAddPost={handleAddPost}
              onAddComment={handleAddComment}
              onLikePost={handleLikePost}
              onMarkCommentUseful={handleMarkCommentUseful}
            />
          )}

          {activeTab === 'proposals' && (
            <ProposalsSection 
              currentUser={currentUser}
              proposals={proposals}
              onAddProposal={handleAddProposal}
              onVoteProposal={handleVoteProposal}
              onModerateProposal={handleModerateProposalByAdmin}
            />
          )}

          {activeTab === 'reviews' && (
            <ReviewsSection 
              currentUser={currentUser}
              companies={companies}
              reviews={reviews}
              onAddReview={handleAddReview}
              onApproveReview={handleApproveReview}
            />
          )}

          {activeTab === 'vacancies' && (
            <VacanciesSection 
              currentUser={currentUser}
              companies={companies}
              vacancies={vacancies}
              onAddVacancy={handleAddVacancy}
              onApplyToVacancy={handleApplyToVacancy}
              onDeleteVacancy={handleDeleteVacancyByOwner}
            />
          )}

          {activeTab === 'admin' && currentUser.role === 'admin' && (
            <AdminSection 
              usersList={usersList}
              reviews={reviews}
              proposals={proposals}
              criteria={criteria}
              stats={systemStats}
              onModifyUser={handleModifyUserAdmin}
              onApproveReview={handleApproveReview}
              onAddCriterion={handleAddCriterionByAdmin}
              onDeleteCriterion={handleDeleteCriterionByAdmin}
            />
          )}

        </div>
      </main>

      {/* Modern Compact Site Footer */}
      <footer id="app_footer" className="mt-auto border-t border-slate-200/80 bg-white py-6">
        <div className="mx-auto flex flex-col md:flex-row items-center justify-between max-w-7xl px-4 sm:px-6 lg:px-8 text-xs text-slate-400 gap-4">
          <div className="flex items-center gap-1.5 justify-center">
            <span className="font-bold text-slate-650">UnrealProfUnion</span>
            <span>© 2026. Профессиональный союз разработчиков Unreal Engine.</span>
          </div>
          <div className="flex gap-4">
            <a href="https://unreal-prof-union.ru" className="hover:text-blue-650 transition">Правила сообщества</a>
            <span>•</span>
            <a href="https://unreal-prof-union.ru" className="hover:text-blue-650 transition">Комитет Грейдинга</a>
            <span>•</span>
            <a href="https://unreal-prof-union.ru" className="hover:text-blue-650 transition">Поддержка</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
