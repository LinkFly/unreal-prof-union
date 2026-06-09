import express from 'express';
import path from 'path';
import fs from 'fs';
import Database from 'better-sqlite3';
import { createServer as createViteServer } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { 
  GRADE_CRITERIA_DATA, 
  FORUM_POSTS_DATA, 
  FORUM_COMMENTS_DATA, 
  INITIAL_PROPOSALS, 
  MOCK_COMPANIES, 
  MOCK_COMPANY_REVIEWS, 
  MOCK_VACANCIES, 
  INITIAL_USER, 
  MOCK_COMPANY_USER, 
  MOCK_ADMIN_USER 
} from './src/data.ts';

// Express setup
const app = express();
const PORT = 3000;

app.use(express.json());

// Open or create SQLite database file in the root directory
const db = new Database('./database.db');
db.pragma('journal_mode = WAL');

// ----------------------------------------------------
// DB SCHEMA CREATION & INITIAL SEEDING
// ----------------------------------------------------
function initDatabase() {
  // 1. Criteria
  db.prepare(`
    CREATE TABLE IF NOT EXISTS criteria (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      level TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      details TEXT NOT NULL
    )
  `).run();

  // 2. Forum Posts
  db.prepare(`
    CREATE TABLE IF NOT EXISTS forum_posts (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      authorName TEXT NOT NULL,
      authorEmail TEXT NOT NULL,
      authorRole TEXT NOT NULL,
      category TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      commentsCount INTEGER DEFAULT 0,
      likes INTEGER DEFAULT 0,
      likedBy TEXT NOT NULL,
      views INTEGER DEFAULT 0,
      type TEXT NOT NULL,
      tags TEXT NOT NULL
    )
  `).run();

  // 3. Forum Comments
  db.prepare(`
    CREATE TABLE IF NOT EXISTS forum_comments (
      id TEXT PRIMARY KEY,
      postId TEXT NOT NULL,
      authorName TEXT NOT NULL,
      authorEmail TEXT NOT NULL,
      authorRole TEXT NOT NULL,
      content TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      likes INTEGER DEFAULT 0,
      parentId TEXT,
      isUseful INTEGER DEFAULT 0
    )
  `).run();

  // 4. Proposals
  db.prepare(`
    CREATE TABLE IF NOT EXISTS proposals (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      problemDescription TEXT NOT NULL,
      suggestedChange TEXT NOT NULL,
      materials TEXT,
      authorName TEXT NOT NULL,
      authorEmail TEXT NOT NULL,
      targetGrade TEXT NOT NULL,
      status TEXT NOT NULL,
      moderatorNotes TEXT,
      upvotes INTEGER DEFAULT 0,
      downvotes INTEGER DEFAULT 0,
      votedBy TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      commentsCount INTEGER DEFAULT 0
    )
  `).run();

  // 5. Companies
  db.prepare(`
    CREATE TABLE IF NOT EXISTS companies (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      logo TEXT NOT NULL,
      description TEXT NOT NULL,
      website TEXT NOT NULL,
      rating REAL DEFAULT 0,
      employeesCount TEXT NOT NULL
    )
  `).run();

  // 6. Company Reviews
  db.prepare(`
    CREATE TABLE IF NOT EXISTS company_reviews (
      id TEXT PRIMARY KEY,
      companyId TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      authorName TEXT NOT NULL,
      authorGrade TEXT,
      rating INTEGER NOT NULL,
      pros TEXT NOT NULL,
      cons TEXT NOT NULL,
      salaryTransparency TEXT NOT NULL,
      recommendation INTEGER DEFAULT 0,
      isApproved INTEGER DEFAULT 0
    )
  `).run();

  // 7. Vacancies
  db.prepare(`
    CREATE TABLE IF NOT EXISTS vacancies (
      id TEXT PRIMARY KEY,
      companyId TEXT NOT NULL,
      companyName TEXT NOT NULL,
      title TEXT NOT NULL,
      grade TEXT NOT NULL,
      salaryMax INTEGER,
      salaryMin INTEGER,
      salaryCurrency TEXT NOT NULL,
      remote TEXT NOT NULL,
      country TEXT NOT NULL,
      city TEXT NOT NULL,
      description TEXT NOT NULL,
      stack TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      applicantsCount INTEGER DEFAULT 0,
      appliedEmails TEXT NOT NULL
    )
  `).run();

  // 8. Notifications
  db.prepare(`
    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      isRead INTEGER DEFAULT 0,
      type TEXT NOT NULL
    )
  `).run();

  // 9. Evaluation History
  db.prepare(`
    CREATE TABLE IF NOT EXISTS evaluation_history (
      id TEXT PRIMARY KEY,
      date TEXT NOT NULL,
      answers TEXT NOT NULL,
      score INTEGER NOT NULL,
      suggestedGrade TEXT NOT NULL,
      recommendedFocus TEXT NOT NULL,
      skillsBreakdown TEXT NOT NULL
    )
  `).run();

  // 10. Users List
  db.prepare(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      avatar TEXT,
      role TEXT NOT NULL,
      unrealExperienceYears INTEGER DEFAULT 0,
      grade TEXT,
      technologies TEXT NOT NULL,
      skills TEXT NOT NULL
    )
  `).run();

  // Seed data if empty (using modern TS / ES module imports rather than dynamic require)
  const criteriaCount = db.prepare('SELECT COUNT(*) as count FROM criteria').get() as { count: number };
  if (criteriaCount.count === 0) {
    console.log('Seeding database with default records from src/data.ts...');

    // Seed criteria
    const insertCrit = db.prepare(`
      INSERT INTO criteria (id, title, level, category, description, details)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    GRADE_CRITERIA_DATA.forEach((crit: any) => {
      insertCrit.run(crit.id, crit.title, crit.level, crit.category, crit.description, JSON.stringify(crit.details));
    });

    // Seed forum posts
    const insertPost = db.prepare(`
      INSERT INTO forum_posts (id, title, content, authorName, authorEmail, authorRole, category, createdAt, commentsCount, likes, likedBy, views, type, tags)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    FORUM_POSTS_DATA.forEach((p: any) => {
      insertPost.run(
        p.id,
        p.title,
        p.content,
        p.authorName,
        p.authorEmail,
        p.authorRole,
        p.category,
        p.createdAt,
        p.commentsCount,
        p.likes,
        JSON.stringify(p.likedBy || []),
        p.views,
        p.type,
        JSON.stringify(p.tags || [])
      );
    });

    // Seed forum comments
    const insertComm = db.prepare(`
      INSERT INTO forum_comments (id, postId, authorName, authorEmail, authorRole, content, createdAt, likes, parentId, isUseful)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    FORUM_COMMENTS_DATA.forEach((c: any) => {
      insertComm.run(
        c.id,
        c.postId,
        c.authorName,
        c.authorEmail,
        c.authorRole,
        c.content,
        c.createdAt,
        c.likes || 0,
        c.parentId || null,
        c.isUseful ? 1 : 0
      );
    });

    // Seed proposals
    const insertProp = db.prepare(`
      INSERT INTO proposals (id, title, problemDescription, suggestedChange, materials, authorName, authorEmail, targetGrade, status, moderatorNotes, upvotes, downvotes, votedBy, createdAt, commentsCount)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    INITIAL_PROPOSALS.forEach((p: any) => {
      insertProp.run(
        p.id,
        p.title,
        p.problemDescription,
        p.suggestedChange,
        p.materials || null,
        p.authorName,
        p.authorEmail,
        p.targetGrade,
        p.status,
        p.moderatorNotes || null,
        p.upvotes || 0,
        p.downvotes || 0,
        JSON.stringify(p.votedBy || {}),
        p.createdAt,
        p.commentsCount || 0
      );
    });

    // Seed companies
    const insertComp = db.prepare(`
      INSERT INTO companies (id, name, logo, description, website, rating, employeesCount)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    MOCK_COMPANIES.forEach((c: any) => {
      insertComp.run(c.id, c.name, c.logo, c.description, c.website, c.rating, c.employeesCount);
    });

    // Seed company reviews
    const insertRev = db.prepare(`
      INSERT INTO company_reviews (id, companyId, createdAt, authorName, authorGrade, rating, pros, cons, salaryTransparency, recommendation, isApproved)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    MOCK_COMPANY_REVIEWS.forEach((r: any) => {
      insertRev.run(
        r.id,
        r.companyId,
        r.createdAt,
        r.authorName,
        r.authorGrade || null,
        r.rating,
        r.pros,
        r.cons,
        r.salaryTransparency,
        r.recommendation ? 1 : 0,
        r.isApproved ? 1 : 0
      );
    });

    // Seed vacancies
    const insertVac = db.prepare(`
      INSERT INTO vacancies (id, companyId, companyName, title, grade, salaryMax, salaryMin, salaryCurrency, remote, country, city, description, stack, createdAt, applicantsCount, appliedEmails)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    MOCK_VACANCIES.forEach((v: any) => {
      insertVac.run(
        v.id,
        v.companyId,
        v.companyName,
        v.title,
        v.grade,
        v.salaryMax || null,
        v.salaryMin || null,
        v.salaryCurrency,
        v.remote,
        v.country,
        v.city,
        v.description,
        JSON.stringify(v.stack || []),
        v.createdAt,
        v.applicantsCount || 0,
        JSON.stringify(v.appliedEmails || [])
      );
    });

    // Seed default notifications
    db.prepare(`
      INSERT INTO notifications (id, title, content, createdAt, isRead, type)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      'inf_1',
      'Добро пожаловать в Союз!',
      'Ознакомьтесь с картой грейдов и пройдите подтверждение квалификации.',
      new Date().toISOString(),
      0,
      'system'
    );

    // Seed users
    const insertUser = db.prepare(`
      INSERT OR REPLACE INTO users (id, name, email, avatar, role, unrealExperienceYears, grade, technologies, skills)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    // Seed our developers, employers and admin users list
    insertUser.run(
      INITIAL_USER.id,
      INITIAL_USER.name,
      INITIAL_USER.email,
      INITIAL_USER.avatar || null,
      INITIAL_USER.role,
      INITIAL_USER.unrealExperienceYears || 0,
      INITIAL_USER.grade || null,
      JSON.stringify(INITIAL_USER.technologies || []),
      JSON.stringify(INITIAL_USER.skills || {})
    );

    insertUser.run(
      MOCK_COMPANY_USER.id,
      MOCK_COMPANY_USER.name,
      MOCK_COMPANY_USER.email,
      MOCK_COMPANY_USER.avatar || null,
      MOCK_COMPANY_USER.role,
      MOCK_COMPANY_USER.unrealExperienceYears || 0,
      MOCK_COMPANY_USER.grade || null,
      JSON.stringify(MOCK_COMPANY_USER.technologies || []),
      JSON.stringify(MOCK_COMPANY_USER.skills || {})
    );

    insertUser.run(
      MOCK_ADMIN_USER.id,
      MOCK_ADMIN_USER.name,
      MOCK_ADMIN_USER.email,
      MOCK_ADMIN_USER.avatar || null,
      MOCK_ADMIN_USER.role,
      MOCK_ADMIN_USER.unrealExperienceYears || 0,
      MOCK_ADMIN_USER.grade || null,
      JSON.stringify(MOCK_ADMIN_USER.technologies || []),
      JSON.stringify(MOCK_ADMIN_USER.skills || {})
    );

    // egor developer
    insertUser.run(
      'usr_4',
      'Егор Романов',
      'romanov.egor@gaming.ru',
      null,
      'developer',
      5,
      'Senior',
      JSON.stringify(['C++', 'Blueprints', 'DirectX', 'Nanite', 'Perforce']),
      JSON.stringify({ cpp: 85, blueprints: 80, multiplayer: 65, optimization: 70, rendering: 75, gameplaySystems: 82 })
    );

    console.log('Database successfully seeded!');
  }
}

// Invoke DB initialization
initDatabase();

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// Endpoint to download the exact, corruption-free git patch file
app.get('/api/download-patch', (req, res) => {
  const patchPath = path.join(process.cwd(), 'unreal.patch');
  if (fs.existsSync(patchPath)) {
    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Content-Disposition', 'attachment; filename="unreal.patch"');
    res.sendFile(patchPath);
  } else {
    res.status(404).send('Patch file not found');
  }
});

// 1. Fetch all shared persistent state values in one payload
app.get('/api/all-data', (req, res) => {
  try {
    // 1. Criteria
    const criteria = db.prepare('SELECT * FROM criteria').all().map((c: any) => ({
      ...c,
      details: JSON.parse(c.details)
    }));

    // 2. Forum posts
    const forumPosts = db.prepare('SELECT * FROM forum_posts ORDER BY createdAt DESC').all().map((p: any) => ({
      ...p,
      likedBy: JSON.parse(p.likedBy),
      tags: JSON.parse(p.tags)
    }));

    // 3. Comments
    const comments = db.prepare('SELECT * FROM forum_comments ORDER BY createdAt ASC').all().map((c: any) => ({
      ...c,
      isUseful: !!c.isUseful
    }));

    // 4. Proposals
    const proposals = db.prepare('SELECT * FROM proposals ORDER BY createdAt DESC').all().map((p: any) => ({
      ...p,
      votedBy: JSON.parse(p.votedBy)
    }));

    // 5. Companies
    const companies = db.prepare('SELECT * FROM companies').all();

    // 6. Reviews
    const reviews = db.prepare('SELECT * FROM company_reviews ORDER BY createdAt DESC').all().map((r: any) => ({
      ...r,
      recommendation: !!r.recommendation,
      isApproved: !!r.isApproved
    }));

    // 7. Vacancies
    const vacancies = db.prepare('SELECT * FROM vacancies ORDER BY createdAt DESC').all().map((v: any) => ({
      ...v,
      stack: JSON.parse(v.stack),
      appliedEmails: JSON.parse(v.appliedEmails)
    }));

    // 8. Notifications
    const notifications = db.prepare('SELECT * FROM notifications ORDER BY createdAt DESC').all().map((n: any) => ({
      ...n,
      isRead: !!n.isRead
    }));

    // 9. Evaluation History
    const evaluationHistory = db.prepare('SELECT * FROM evaluation_history ORDER BY date DESC').all().map((h: any) => ({
      ...h,
      answers: JSON.parse(h.answers),
      recommendedFocus: JSON.parse(h.recommendedFocus),
      skillsBreakdown: JSON.parse(h.skillsBreakdown)
    }));

    // 10. Users List
    const usersList = db.prepare('SELECT * FROM users').all().map((u: any) => ({
      ...u,
      technologies: JSON.parse(u.technologies),
      skills: JSON.parse(u.skills)
    }));

    res.json({
      criteria,
      forumPosts,
      comments,
      proposals,
      companies,
      reviews,
      vacancies,
      notifications,
      evaluationHistory,
      usersList
    });
  } catch (error: any) {
    console.error('Error fetching data from sqlite:', error);
    res.status(500).json({ error: error.message });
  }
});

// 2. Put / modify single User profile details (bio, stack, role, etc)
app.put('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  try {
    const existing = db.prepare('SELECT * FROM users WHERE id = ?').get(id) as any;
    if (!existing) {
      return res.status(404).json({ error: 'User not found' });
    }

    const name = updates.name !== undefined ? updates.name : existing.name;
    const email = updates.email !== undefined ? updates.email : existing.email;
    const role = updates.role !== undefined ? updates.role : existing.role;
    const unrealExperienceYears = updates.unrealExperienceYears !== undefined ? updates.unrealExperienceYears : existing.unrealExperienceYears;
    const grade = updates.grade !== undefined ? updates.grade : existing.grade;
    
    const technologies = updates.technologies !== undefined 
      ? JSON.stringify(updates.technologies) 
      : existing.technologies;
      
    const skills = updates.skills !== undefined 
      ? JSON.stringify(updates.skills) 
      : existing.skills;

    db.prepare(`
      UPDATE users 
      SET name = ?, email = ?, role = ?, unrealExperienceYears = ?, grade = ?, technologies = ?, skills = ?
      WHERE id = ?
    `).run(name, email, role, unrealExperienceYears, grade, technologies, skills, id);

    // Retrieve updated record to send back
    const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(id) as any;
    res.json({
      ...updated,
      technologies: JSON.parse(updated.technologies),
      skills: JSON.parse(updated.skills)
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Post a Forum Post
app.post('/api/posts', (req, res) => {
  const post = req.body;
  try {
    db.prepare(`
      INSERT INTO forum_posts (id, title, content, authorName, authorEmail, authorRole, category, createdAt, commentsCount, likes, likedBy, views, type, tags)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      post.id,
      post.title,
      post.content,
      post.authorName,
      post.authorEmail,
      post.authorRole,
      post.category,
      post.createdAt,
      0,
      0,
      JSON.stringify(post.likedBy || []),
      0,
      post.type,
      JSON.stringify(post.tags || [])
    );
    res.status(201).json({ message: 'Post created' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Like / Unlike a Forum Post
app.post('/api/posts/:id/like', (req, res) => {
  const { id } = req.params;
  const { email } = req.body;
  try {
    const post = db.prepare('SELECT * FROM forum_posts WHERE id = ?').get(id) as any;
    if (!post) {
      return res.status(444).json({ error: 'Post not found' });
    }

    const likedBy = JSON.parse(post.likedBy) as string[];
    const isLiked = likedBy.includes(email);
    let updatedLikes = post.likes;
    let newLikedBy = [...likedBy];

    if (isLiked) {
      newLikedBy = newLikedBy.filter(e => e !== email);
      updatedLikes -= 1;
    } else {
      newLikedBy.push(email);
      updatedLikes += 1;
    }

    db.prepare(`
      UPDATE forum_posts 
      SET likes = ?, likedBy = ? 
      WHERE id = ?
    `).run(updatedLikes, JSON.stringify(newLikedBy), id);

    res.json({ likes: updatedLikes, likedBy: newLikedBy });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Add Forum Comment (and increment post counter)
app.post('/api/comments', (req, res) => {
  const comment = req.body;
  try {
    db.prepare(`
      INSERT INTO forum_comments (id, postId, authorName, authorEmail, authorRole, content, createdAt, likes, parentId, isUseful)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      comment.id,
      comment.postId,
      comment.authorName,
      comment.authorEmail,
      comment.authorRole,
      comment.content,
      comment.createdAt,
      0,
      comment.parentId || null,
      0
    );

    // Increment comments count on corresponding post
    db.prepare('UPDATE forum_posts SET commentsCount = commentsCount + 1 WHERE id = ?').run(comment.postId);

    // Create system notification if commenter is not author of post
    const post = db.prepare('SELECT * FROM forum_posts WHERE id = ?').get(comment.postId) as any;
    if (post && post.authorEmail !== comment.authorEmail) {
      db.prepare(`
        INSERT INTO notifications (id, title, content, createdAt, isRead, type)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(
        'notif_c_' + Date.now(),
        'Новый комментарий!',
        `${comment.authorName} ответил в вашей публикации: "${post.title.substring(0, 30)}..."`,
        new Date().toISOString(),
        0,
        'comment'
      );
    }

    res.status(201).json({ message: 'Comment published' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 6. Mark Forum Comment as Useful
app.post('/api/comments/:id/useful', (req, res) => {
  const { id } = req.params;
  try {
    db.prepare('UPDATE forum_comments SET isUseful = 1 WHERE id = ?').run(id);
    res.json({ message: 'Marked useful' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 7. Create Criteria proposals
app.post('/api/proposals', (req, res) => {
  const prop = req.body;
  try {
    db.prepare(`
      INSERT INTO proposals (id, title, problemDescription, suggestedChange, materials, authorName, authorEmail, targetGrade, status, moderatorNotes, upvotes, downvotes, votedBy, createdAt, commentsCount)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      prop.id,
      prop.title,
      prop.problemDescription,
      prop.suggestedChange,
      prop.materials || null,
      prop.authorName,
      prop.authorEmail,
      prop.targetGrade,
      prop.status,
      null,
      0,
      0,
      JSON.stringify({}),
      prop.createdAt,
      0
    );

    // Insert alert for administrator queue
    db.prepare(`
      INSERT INTO notifications (id, title, content, createdAt, isRead, type)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      'not_prop_' + Date.now(),
      'Предложена новая критерия',
      `Инициатива "${prop.title.substring(0, 30)}..." отправлена в Комитет союза на модерацию.`,
      new Date().toISOString(),
      0,
      'proposal'
    );

    res.status(201).json({ message: 'Proposal submitted' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 8. Vote on Proposal
app.post('/api/proposals/:id/vote', (req, res) => {
  const { id } = req.params;
  const { email, type } = req.body; // type: 'up' or 'down'
  try {
    const proposal = db.prepare('SELECT * FROM proposals WHERE id = ?').get(id) as any;
    if (!proposal) {
      return res.status(404).json({ error: 'Proposal not found' });
    }

    const votedBy = JSON.parse(proposal.votedBy);
    const prevVote = votedBy[email];

    let upvotes = proposal.upvotes;
    let downvotes = proposal.downvotes;

    if (prevVote === type) {
      // Undo vote
      if (type === 'up') upvotes -= 1;
      else downvotes -= 1;
      delete votedBy[email];
    } else {
      // Change vote or add fresh
      if (prevVote === 'up') upvotes -= 1;
      if (prevVote === 'down') downvotes -= 1;

      if (type === 'up') upvotes += 1;
      else downvotes += 1;
      votedBy[email] = type;
    }

    db.prepare(`
      UPDATE proposals 
      SET upvotes = ?, downvotes = ?, votedBy = ? 
      WHERE id = ?
    `).run(upvotes, downvotes, JSON.stringify(votedBy), id);

    res.json({ upvotes, downvotes, votedBy });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 9. Moderate proposal by Admin
app.post('/api/proposals/:id/moderate', (req, res) => {
  const { id } = req.params;
  const { status, note } = req.body;
  try {
    db.prepare(`
      UPDATE proposals 
      SET status = ?, moderatorNotes = ? 
      WHERE id = ?
    `).run(status, note || null, id);

    // If accepted by safety filter, insert into the system criteria automatically
    if (status === 'Accepted') {
      const proposal = db.prepare('SELECT * FROM proposals WHERE id = ?').get(id) as any;
      if (proposal) {
        db.prepare(`
          INSERT INTO criteria (id, title, level, category, description, details)
          VALUES (?, ?, ?, ?, ?, ?)
        `).run(
          'crit_inj_' + Date.now(),
          proposal.title,
          proposal.targetGrade,
          'Architecture',
          proposal.suggestedChange,
          JSON.stringify([proposal.problemDescription.substring(0, 100)])
        );
      }
    }

    // Trigger alert
    db.prepare(`
      INSERT INTO notifications (id, title, content, createdAt, isRead, type)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      'not_prop_mod_' + Date.now(),
      'Решение по вашей инициативе',
      `Статус предложения получил новый статус Комитета: "${status}".`,
      new Date().toISOString(),
      0,
      'proposal'
    );

    res.json({ message: 'Moderation recorded' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 10. Write Transparent Employer Review
app.post('/api/reviews', (req, res) => {
  const rev = req.body;
  try {
    db.prepare(`
      INSERT INTO company_reviews (id, companyId, createdAt, authorName, authorGrade, rating, pros, cons, salaryTransparency, recommendation, isApproved)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      rev.id,
      rev.companyId,
      rev.createdAt,
      rev.authorName,
      rev.authorGrade || null,
      rev.rating,
      rev.pros,
      rev.cons,
      rev.salaryTransparency,
      rev.recommendation ? 1 : 0,
      rev.isApproved ? 1 : 0
    );

    if (rev.isApproved) {
      db.prepare(`
        INSERT INTO notifications (id, title, content, createdAt, isRead, type)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(
        'not_rev_' + Date.now(),
        'Опубликован отзыв',
        'Новый прозрачный отзыв о работодателе подтвержден Комитетом союза.',
        new Date().toISOString(),
        0,
        'system'
      );
    }

    res.status(201).json({ message: 'Review added' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 11. Approve a review
app.post('/api/reviews/:id/approve', (req, res) => {
  const { id } = req.params;
  try {
    db.prepare('UPDATE company_reviews SET isApproved = 1 WHERE id = ?').run(id);

    db.prepare(`
      INSERT INTO notifications (id, title, content, createdAt, isRead, type)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      'not_rev_ap_' + Date.now(),
      'Отзыв подтвержден союзом',
      'Новый анонимный отзыв сотрудника успешно проверен и опубликован.',
      new Date().toISOString(),
      0,
      'system'
    );

    res.json({ message: 'Review approved' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 12. Add a vacancy
app.post('/api/vacancies', (req, res) => {
  const vacancy = req.body;
  try {
    db.prepare(`
      INSERT INTO vacancies (id, companyId, companyName, title, grade, salaryMax, salaryMin, salaryCurrency, remote, country, city, description, stack, createdAt, applicantsCount, appliedEmails)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      vacancy.id,
      vacancy.companyId,
      vacancy.companyName,
      vacancy.title,
      vacancy.grade,
      vacancy.salaryMax || null,
      vacancy.salaryMin || null,
      vacancy.salaryCurrency,
      vacancy.remote,
      vacancy.country,
      vacancy.city,
      vacancy.description,
      JSON.stringify(vacancy.stack || []),
      vacancy.createdAt,
      0,
      JSON.stringify([])
    );

    db.prepare(`
      INSERT INTO notifications (id, title, content, createdAt, isRead, type)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      'not_vac_' + Date.now(),
      'Новая вакансия!',
      `${vacancy.companyName} ищет специалиста уровня ${vacancy.grade}: "${vacancy.title}".`,
      new Date().toISOString(),
      0,
      'vacancy'
    );

    res.status(201).json({ message: 'Vacancy created' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 13. Apply to a vacancy
app.post('/api/vacancies/:id/apply', (req, res) => {
  const { id } = req.params;
  const { email } = req.body;
  try {
    const vc = db.prepare('SELECT * FROM vacancies WHERE id = ?').get(id) as any;
    if (!vc) {
      return res.status(404).json({ error: 'Vacancy not found' });
    }

    const appliedEmails = JSON.parse(vc.appliedEmails) as string[];
    if (appliedEmails.includes(email)) {
      return res.status(400).json({ error: 'Already applied' });
    }

    const newApplied = [...appliedEmails, email];
    const newCount = vc.applicantsCount + 1;

    db.prepare(`
      UPDATE vacancies 
      SET appliedEmails = ?, applicantsCount = ? 
      WHERE id = ?
    `).run(JSON.stringify(newApplied), newCount, id);

    // Dynamic system alert for the candidate
    db.prepare(`
      INSERT INTO notifications (id, title, content, createdAt, isRead, type)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      'not_app_' + Date.now(),
      'Успешный отклик!',
      `Вы откликнулись на вакансию "${vc.title}" в ${vc.companyName}. Координаторы союза свяжутся с вами.`,
      new Date().toISOString(),
      0,
      'vacancy'
    );

    res.json({ appliedEmails: newApplied, applicantsCount: newCount });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 14. Delete a vacancy
app.delete('/api/vacancies/:id', (req, res) => {
  const { id } = req.params;
  try {
    db.prepare('DELETE FROM vacancies WHERE id = ?').run(id);
    res.json({ message: 'Vacancy deleted' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 15. Manage general criteria
app.post('/api/criteria', (req, res) => {
  const crit = req.body;
  try {
    db.prepare(`
      INSERT INTO criteria (id, title, level, category, description, details)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(crit.id, crit.title, crit.level, crit.category, crit.description, JSON.stringify(crit.details || []));
    res.status(201).json({ message: 'Criterion created' });
  } catch (error: any) {
    res.status(550).json({ error: error.message });
  }
});

app.delete('/api/criteria/:id', (req, res) => {
  const { id } = req.params;
  try {
    db.prepare('DELETE FROM criteria WHERE id = ?').run(id);
    res.json({ message: 'Criterion deleted' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 16. Clear notifications
app.post('/api/notifications/clear', (req, res) => {
  try {
    db.prepare('DELETE FROM notifications').run();
    res.json({ message: 'Notifications cleared' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Mark single notification as read
app.post('/api/notifications/:id/read', (req, res) => {
  const { id } = req.params;
  try {
    db.prepare('UPDATE notifications SET isRead = 1 WHERE id = ?').run(id);
    res.json({ message: 'Notification read' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 17. Evaluation test result saves
app.post('/api/evaluation/history', (req, res) => {
  const history = req.body; // TestResult
  try {
    db.prepare(`
      INSERT INTO evaluation_history (id, date, answers, score, suggestedGrade, recommendedFocus, skillsBreakdown)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      history.id,
      history.date,
      JSON.stringify(history.answers),
      history.score,
      history.suggestedGrade,
      JSON.stringify(history.recommendedFocus),
      JSON.stringify(history.skillsBreakdown)
    );
    res.status(201).json({ message: 'Test score history saved' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ----------------------------------------------------
// VITE CLIENT DEV & PROD SETUP
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      configFile: false,
      plugins: [react(), tailwindcss()],
      resolve: {
        alias: {
          '@': path.resolve(process.cwd(), '.'),
        },
      },
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`UnrealProfUnion database API running on http://localhost:${PORT}`);
  });
}

startServer();
