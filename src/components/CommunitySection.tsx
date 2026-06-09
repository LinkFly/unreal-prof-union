import React, { useState } from 'react';
import { 
  ForumPost, 
  ForumComment, 
  ForumCategory, 
  UserProfile 
} from '../types';
import { 
  MessageSquare, 
  ThumbsUp, 
  Eye, 
  Filter, 
  PlusCircle, 
  FolderKey, 
  Search,
  Check,
  Award,
  Sparkles,
  Bookmark
} from 'lucide-react';

interface CommunitySectionProps {
  currentUser: UserProfile;
  posts: ForumPost[];
  comments: ForumComment[];
  onAddPost: (post: ForumPost) => void;
  onAddComment: (comment: ForumComment) => void;
  onLikePost: (postId: string) => void;
  onMarkCommentUseful?: (commentId: string) => void;
}

const CATEGORY_GROUPS = {
  Programming: [
    { value: 'Programming_Gameplay', label: 'Gameplay Logic' },
    { value: 'Programming_AI', label: 'Artificial Intelligence (AI)' },
    { value: 'Programming_Multiplayer', label: 'Network & Multiplayer' },
    { value: 'Programming_Tools', label: 'Engine Tools Customization' },
    { value: 'Programming_UI', label: 'User Interfaces (UMG)' }
  ],
  'Content Creation': [
    { value: 'Content_Environment', label: 'Environment World Art' },
    { value: 'Content_Characters', label: 'Characters & Rigging' },
    { value: 'Content_Animation', label: 'Animation Blueprints' },
    { value: 'Content_VFX', label: 'Niagara Code & VFX' },
    { value: 'Content_Audio', label: 'Sound & Audio' }
  ],
  Design: [
    { value: 'Design_Game', label: 'Core Game Design' },
    { value: 'Design_Level', label: 'Level Assembly' },
    { value: 'Design_Systems', label: 'Systems & Math' },
    { value: 'Design_Narrative', label: 'Narrative Storytelling' },
    { value: 'Design_UX', label: 'UX Interaction Flow' }
  ],
  'Technical & Leadership': [
    { value: 'Technical_Optimization', label: 'Optimization & Profiling' },
    { value: 'Technical_QA', label: 'QA Automation Testing' },
    { value: 'Technical_DevOps', label: 'DevOps & CI/CD Pipelines' },
    { value: 'Technical_Pipeline', label: 'Art Pipeline Workflow' },
    { value: 'Technical_Leadership', label: 'Technical Team Leadership' }
  ]
};

export default function CommunitySection({
  currentUser,
  posts,
  comments,
  onAddPost,
  onAddComment,
  onLikePost,
  onMarkCommentUseful
}: CommunitySectionProps) {
  const [activeCategory, setActiveCategory] = useState<ForumCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeType, setActiveType] = useState<'all' | 'article' | 'discussion'>('all');

  // Form states
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState<ForumCategory>('Programming_Gameplay');
  const [newType, setNewType] = useState<'article' | 'discussion'>('article');
  const [newTagsStr, setNewTagsStr] = useState('');

  // Comment state
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [commentTextState, setCommentTextState] = useState<{ [postId: string]: string }>({});

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const tagsArray = newTagsStr
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const post: ForumPost = {
      id: 'post_' + Date.now(),
      title: newTitle,
      content: newContent,
      authorName: currentUser.name,
      authorEmail: currentUser.email,
      authorRole: currentUser.role,
      category: newCategory,
      createdAt: new Date().toISOString(),
      commentsCount: 0,
      likes: 0,
      likedBy: [],
      views: 1,
      type: newType,
      tags: tagsArray.length > 0 ? tagsArray : ['General']
    };

    onAddPost(post);
    setNewTitle('');
    setNewContent('');
    setNewTagsStr('');
    setShowCreateForm(false);
  };

  const handlePostComment = (postId: string) => {
    const text = commentTextState[postId];
    if (!text || !text.trim()) return;

    const comment: ForumComment = {
      id: 'com_' + Date.now(),
      postId,
      authorName: currentUser.name,
      authorEmail: currentUser.email,
      authorRole: currentUser.role,
      content: text,
      createdAt: new Date().toISOString(),
      likes: 0
    };

    onAddComment(comment);
    setCommentTextState({
      ...commentTextState,
      [postId]: ''
    });
  };

  const filteredPosts = posts.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchesType = activeType === 'all' || post.type === activeType;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesType && matchesSearch;
  });

  const getCategoryLabel = (val: string) => {
    for (const [group, items] of Object.entries(CATEGORY_GROUPS)) {
      const match = items.find(i => i.value === val);
      if (match) return `${group} • ${match.label}`;
    }
    return val;
  };

  return (
    <div id="community_view" className="space-y-6 animate-fade-in py-4 text-left">
      
      {/* Search and Compose Header Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          <input
            id="community_search"
            type="text"
            placeholder="Поиск статей, вопросов или тегов..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
          />
        </div>
        
        {currentUser.role !== 'guest' && (
          <button
            id="write_post_btn"
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="w-full md:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm shadow-blue-500/10 cursor-pointer"
          >
            <PlusCircle className="h-4.5 w-4.5" />
            Написать статью / Начать обсуждение
          </button>
        )}
      </div>

      {/* Write Post UI form drawer */}
      {showCreateForm && (
        <form 
          id="post_submission_form" 
          onSubmit={handleCreatePost} 
          className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4"
        >
          <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider">Создать публикацию</span>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Заголовок публикации:</label>
              <input
                id="post_title_input"
                type="text"
                required
                placeholder="Например: Как я настроил репликацию физики мяча в мультиплеере"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Формат:</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as any)}
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                >
                  <option value="article">Полезная Статья</option>
                  <option value="discussion">Живое Обсуждение</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Раздел сообщества:</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                >
                  {Object.entries(CATEGORY_GROUPS).map(([group, list]) => (
                    <optgroup key={group} label={group}>
                      {list.map(f => (
                        <option key={f.value} value={f.value}>{f.label}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Содержание:</label>
            <textarea
              id="post_body_input"
              required
              rows={5}
              placeholder="Опишите ваш кейс, вопросы, прикрепите код С++ или скрины графа..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Теги (через запятую):</label>
            <input
              type="text"
              placeholder="Optimization, C++, UE5, Network"
              value={newTagsStr}
              onChange={(e) => setNewTagsStr(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-600"
            />
          </div>

          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs"
            >
              Отмена
            </button>
            <button
              id="submit_new_post_btn"
              type="submit"
              className="px-5 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold"
            >
              Опубликовать в ленту
            </button>
          </div>
        </form>
      )}

      {/* Main Forum Split Layout: categories navigation vs thread list */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Navigation Sidebar of Categories */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
            <Filter className="h-4.5 w-4.5 text-blue-600" />
            <span className="text-xs font-bold text-slate-800">Разделы & Рубрики</span>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => setActiveCategory('all')}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold ${
                activeCategory === 'all'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              Все направления
            </button>

            {Object.entries(CATEGORY_GROUPS).map(([group, items]) => (
              <div key={group} className="space-y-1">
                <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400 px-3">{group}</span>
                <div className="space-y-0.5">
                  {items.map(item => (
                    <button
                      key={item.value}
                      onClick={() => setActiveCategory(item.value as any)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-[11px] font-medium leading-normal block ${
                        activeCategory === item.value
                          ? 'bg-blue-50 text-blue-700 font-bold'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Display List of Threads */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Format filter Pills */}
          <div className="flex gap-2">
            {[
              { id: 'all', label: 'Все посты' },
              { id: 'article', label: 'Полезные статьи' },
              { id: 'discussion', label: 'Активные обсуждения' }
            ].map(pill => (
              <button
                key={pill.id}
                onClick={() => setActiveType(pill.id as any)}
                className={`px-3 py-1.5 text-xs rounded-full font-medium border transition-colors cursor-pointer ${
                  activeType === pill.id
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {/* Active List */}
          {filteredPosts.length === 0 ? (
            <div className="bg-white border border-slate-100 rounded-2xl py-12 text-center text-slate-500">
              <MessageSquare className="h-10 w-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs">В данной рубрике публикаций пока нет. Станьте первым!</p>
            </div>
          ) : (
            filteredPosts.map(post => {
              const isOpen = activePostId === post.id;
              const postComments = comments.filter(c => c.postId === post.id);
              const userHasLiked = currentUser.email && post.likedBy?.includes(currentUser.email);

              return (
                <div 
                  key={post.id} 
                  id={`post_card_${post.id}`}
                  className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl shadow-sm overflow-hidden transition-all duration-200"
                >
                  <div className="p-5 sm:p-6 space-y-4">
                    
                    {/* Author & Header meta info */}
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs uppercase text-center">
                          {post.authorName[0]}
                        </div>
                        <div>
                          <span className="font-bold text-slate-800 block leading-tight">{post.authorName}</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5 uppercase tracking-wide">
                            {post.authorRole === 'developer' ? 'Разработчик • ' : post.authorRole === 'employer' ? 'Работодатель • ' : 'Админ • '}
                            {new Date(post.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-bold">
                        {getCategoryLabel(post.category)}
                      </span>
                    </div>

                    {/* Post Content Body */}
                    <div className="space-y-2">
                      <h3 
                        onClick={() => setActivePostId(isOpen ? null : post.id)}
                        className="text-base font-bold text-slate-900 leading-snug cursor-pointer hover:text-blue-600 hover:underline"
                      >
                        {post.title}
                      </h3>
                      <p className={`text-xs sm:text-sm text-slate-650 leading-relaxed ${isOpen ? '' : 'line-clamp-3'}`}>
                        {post.content}
                      </p>
                    </div>

                    {/* Metadata tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-md font-semibold">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Interactive buttons */}
                    <div className="flex items-center gap-6 pt-3 border-t border-slate-100 text-xs text-slate-500">
                      
                      <button
                        id={`post_like_btn_${post.id}`}
                        onClick={() => onLikePost(post.id)}
                        className={`flex items-center gap-2 hover:text-slate-900 transition-colors cursor-pointer ${
                          userHasLiked ? 'text-blue-600 font-bold' : ''
                        }`}
                      >
                        <ThumbsUp className={`h-4 w-4 ${userHasLiked ? 'fill-blue-100 text-blue-600' : ''}`} />
                        <span>Код-Респект ({post.likes || 0})</span>
                      </button>

                      <button
                        onClick={() => setActivePostId(isOpen ? null : post.id)}
                        className="flex items-center gap-2 hover:text-slate-900 transition-colors cursor-pointer"
                      >
                        <MessageSquare className="h-4 w-4" />
                        <span>Комментарии ({postComments.length})</span>
                      </button>

                    </div>

                  </div>

                  {/* Draw comments expanded drawer */}
                  {isOpen && (
                    <div className="bg-slate-50/50 p-4 border-t border-slate-100 space-y-4">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block px-2">
                        ОБСУЖДЕНИЕ ({postComments.length})
                      </span>

                      {/* Display Comments */}
                      <div className="space-y-3">
                        {postComments.length === 0 ? (
                          <p className="text-xs text-slate-400 italic px-2">Комментариев еще нет. Поделитесь своим профессиональным мнением!</p>
                        ) : (
                          postComments.map(com => (
                            <div 
                              key={com.id} 
                              id={`comment_row_${com.id}`}
                              className="bg-white border border-slate-150 p-3.5 rounded-xl space-y-2 relative"
                            >
                              <div className="flex justify-between items-center text-xs text-slate-500">
                                <div className="flex items-center gap-2">
                                  <div className="h-5 w-5 bg-slate-100 rounded-full flex items-center justify-center font-bold text-[10px] text-slate-600">
                                    {com.authorName[0]}
                                  </div>
                                  <span className="font-bold text-slate-700">{com.authorName}</span>
                                  {com.authorRole === 'admin' && (
                                    <span className="bg-rose-100 text-rose-700 text-[9px] font-black px-1.5 rounded">MOD</span>
                                  )}
                                </div>
                                <span className="text-[10px] text-slate-400">
                                  {new Date(com.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>

                              <p className="text-xs text-slate-700 leading-snug">{com.content}</p>

                              {/* MARK USEFUL FEATURE - ONLY FOR SENDER OF THREAD OR ADMIN */}
                              <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-100/50 mt-2">
                                {com.isUseful ? (
                                  <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                                    Решение отмечено автором
                                  </span>
                                ) : (
                                  (currentUser.email === post.authorEmail || currentUser.role === 'admin') && (
                                    <button
                                      onClick={() => onMarkCommentUseful && onMarkCommentUseful(com.id)}
                                      className="text-blue-600 hover:underline font-semibold cursor-pointer"
                                    >
                                      Отметить как полезный ответ
                                    </button>
                                  )
                                )}
                              </div>
                            </div>
                          ))
                        )}
                      </div>

                      {/* Add comment box */}
                      {currentUser.role !== 'guest' && (
                        <div className="flex gap-2 pt-2">
                          <input
                            type="text"
                            placeholder="Напишите конструктивный ответ специалисту..."
                            value={commentTextState[post.id] || ''}
                            onChange={(e) => setCommentTextState({
                              ...commentTextState,
                              [post.id]: e.target.value
                            })}
                            className="flex-1 px-3 py-2 border border-slate-200 bg-white rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
                          />
                          <button
                            onClick={() => handlePostComment(post.id)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
                          >
                            Ответить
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

    </div>
  );
}
