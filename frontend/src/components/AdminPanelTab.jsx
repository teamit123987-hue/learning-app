import React, { useState, useEffect } from 'react';
import {
  UploadCloud,
  Database,
  CheckCircle2,
  Trash2,
  FileText,
  Film,
  Headphones,
  Image as ImageIcon,
  HelpCircle,
  BookOpen,
  FlaskConical,
  Plus,
  ExternalLink,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { SpringCard, SpringButton, SpringCelebrationBurst } from './SpringPrimitives';
import { api, coerceGrade, gradeLabel } from '../lib/api';

const ADMIN_SECTIONS = [
  { id: 'file', label: 'Upload File / Media', icon: UploadCloud },
  { id: 'question', label: 'Add Quiz / Practice Q', icon: HelpCircle },
  { id: 'english', label: 'Add L·R·S·W Lesson', icon: BookOpen },
  { id: 'studio', label: 'Add Science / Comp / Art', icon: FlaskConical },
  { id: 'skill', label: 'Add New Video Skill', icon: Film }
];

const TARGET_TABS = [
  { id: 'videos', label: 'Video Courses' },
  { id: 'reading', label: 'Reading' },
  { id: 'listening', label: 'Listening' },
  { id: 'speaking', label: 'Speaking' },
  { id: 'writing', label: 'Writing' },
  { id: 'practice', label: 'Skill Practice' },
  { id: 'science', label: 'Science Lab' },
  { id: 'computing', label: 'Computing (0059/0860)' },
  { id: 'art', label: 'Art & Design (0067)' },
  { id: 'worksheets', label: 'Printable Worksheets' }
];

export function AdminPanelTab({
  gradesOverview,
  activeGrade,
  curriculum,
  onContentChanged
}) {
  const [section, setSection] = useState('file');
  const [filterGrade, setFilterGrade] = useState('all');
  const [uploads, setUploads] = useState({ resources: [], questions: [], englishItems: [], studioItems: [], customSkills: [] });
  const [loadingList, setLoadingList] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);
  const [burstKey, setBurstKey] = useState(0);

  // Common target grade
  const [formGrade, setFormGrade] = useState(coerceGrade(activeGrade, 4));

  // Form 1: File / Resource Upload (Supabase Storage + learning_resources table)
  const [targetTab, setTargetTab] = useState('videos');
  const [resourceType, setResourceType] = useState('pdf');
  const [resTitle, setResTitle] = useState('');
  const [resCode, setResCode] = useState('');
  const [resDesc, setResDesc] = useState('');
  const [resArabic, setResArabic] = useState('');
  const [resExternalUrl, setResExternalUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  // Form 2: Custom Question (custom_questions table)
  const [qSkillId, setQSkillId] = useState('');
  const [qType, setQType] = useState('choice');
  const [qPrompt, setQPrompt] = useState('');
  const [qChoices, setQChoices] = useState('12, 15, 18, 24');
  const [qAnswer, setQAnswer] = useState('');
  const [qHint, setQHint] = useState('');
  const [qExplain, setQExplain] = useState('');
  const [qInQuiz, setQInQuiz] = useState(true);

  // Form 3: Custom L-R-S-W Lesson (custom_english_items)
  const [engMode, setEngMode] = useState('reading');
  const [engTitle, setEngTitle] = useState('');
  const [engCode, setEngCode] = useState('0058');
  const [engContent, setEngContent] = useState('');
  const [engQuestion, setEngQuestion] = useState('');
  const [engChoices, setEngChoices] = useState('');
  const [engAnswer, setEngAnswer] = useState('');
  const [engArabic, setEngArabic] = useState('');

  // Form 4: Custom Science / Computing / Art Activity (custom_science_items)
  const [stSubject, setStSubject] = useState('science');
  const [stStrand, setStStrand] = useState('Biology');
  const [stTitle, setStTitle] = useState('');
  const [stSummary, setStSummary] = useState('');
  const [stCheckQ, setStCheckQ] = useState('');
  const [stCheckChoices, setStCheckChoices] = useState('');
  const [stCheckAnswer, setStCheckAnswer] = useState('');

  // Form 5: Custom Video Skill (learning_skills)
  const [skSubject, setSkSubject] = useState('math');
  const [skTitle, setSkTitle] = useState('');
  const [skVideoTitle, setSkVideoTitle] = useState('');
  const [skVideoUrl, setSkVideoUrl] = useState('');
  const [skVideoFile, setSkVideoFile] = useState(null);
  const [skStepNote, setSkStepNote] = useState('');

  useEffect(() => {
    setFormGrade(coerceGrade(activeGrade, 4));
  }, [activeGrade]);

  useEffect(() => {
    const first = curriculum?.topics?.[0]?.skills?.[0]?.id;
    if (first && !qSkillId) setQSkillId(first);
  }, [curriculum]);

  const loadUploads = async () => {
    setLoadingList(true);
    try {
      const data = await api.getAdminUploads(filterGrade);
      setUploads(data);
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message });
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    loadUploads();
  }, [filterGrade]);

  const notifySuccess = async (text) => {
    setBurstKey((k) => k + 1);
    setStatusMsg({ type: 'success', text });
    await loadUploads();
    if (onContentChanged) await onContentChanged(formGrade);
  };

  const handleUploadFileSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg(null);
    try {
      let fileUrl = resExternalUrl.trim();
      let storagePath = null;
      let mimeType = null;
      let fileSizeBytes = 0;

      if (selectedFile) {
        const uploaded = await api.uploadFileToStorage(selectedFile, targetTab);
        fileUrl = uploaded.publicUrl;
        storagePath = uploaded.storagePath;
        mimeType = uploaded.mimeType || selectedFile.type;
        fileSizeBytes = uploaded.fileSizeBytes || selectedFile.size;
      }

      if (!fileUrl) {
        throw new Error('Please choose a file from your device/computer OR paste a media URL.');
      }

      await api.createResource({
        grade: formGrade,
        targetTab,
        resourceType,
        title: resTitle,
        cambridgeCode: resCode,
        description: resDesc,
        arabicHint: resArabic,
        fileUrl,
        storagePath,
        mimeType,
        fileSizeBytes
      });

      setResTitle('');
      setResDesc('');
      setResArabic('');
      setResExternalUrl('');
      setSelectedFile(null);
      await notifySuccess(`Uploaded "${resTitle}" directly to Live Supabase Database & Storage!`);
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateQuestion = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg(null);
    try {
      await api.createCustomQuestion({
        grade: formGrade,
        skillId: qSkillId || `custom-g${formGrade}`,
        questionType: qType,
        prompt: qPrompt,
        choicesText: qChoices,
        answer: qAnswer,
        hint: qHint,
        explanation: qExplain,
        includeInQuiz: qInQuiz
      });
      setQPrompt('');
      setQAnswer('');
      setQHint('');
      setQExplain('');
      await notifySuccess(`Question saved live to Supabase for ${gradeLabel(formGrade)}!`);
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateEnglish = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg(null);
    try {
      await api.createCustomEnglishItem({
        grade: formGrade,
        mode: engMode,
        cambridgeCode: engCode,
        title: engTitle,
        contentText: engContent,
        question: engQuestion,
        choicesText: engChoices,
        answer: engAnswer,
        arabicHint: engArabic
      });
      setEngTitle('');
      setEngContent('');
      setEngQuestion('');
      setEngChoices('');
      setEngAnswer('');
      await notifySuccess(`Added ${engMode.toUpperCase()} lesson "${engTitle}" to Live Supabase!`);
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateStudio = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg(null);
    try {
      await api.createCustomStudioItem({
        grade: formGrade,
        subject: stSubject,
        strand: stStrand,
        title: stTitle,
        summary: stSummary,
        checkQuestion: stCheckQ,
        checkChoicesText: stCheckChoices,
        checkAnswer: stCheckAnswer
      });
      setStTitle('');
      setStSummary('');
      setStCheckQ('');
      setStCheckChoices('');
      setStCheckAnswer('');
      await notifySuccess(`Published ${stSubject.toUpperCase()} module "${stTitle}" to Live Supabase!`);
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateSkill = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg(null);
    try {
      let videoUrl = skVideoUrl.trim();
      if (skVideoFile) {
        const up = await api.uploadFileToStorage(skVideoFile, 'videos');
        videoUrl = up.publicUrl;
      }
      await api.createCustomSkill({
        grade: formGrade,
        subject: skSubject,
        title: skTitle,
        videoTitle: skVideoTitle || skTitle,
        videoUrl,
        exampleSteps: skStepNote ? [skStepNote] : []
      });
      setSkTitle('');
      setSkVideoTitle('');
      setSkVideoUrl('');
      setSkVideoFile(null);
      setSkStepNote('');
      await notifySuccess(`New Skill "${skTitle}" saved live to Supabase!`);
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (kind, id) => {
    try {
      await api.deleteAdminUpload(kind, id);
      await loadUploads();
      if (onContentChanged) await onContentChanged(formGrade);
      setStatusMsg({ type: 'success', text: 'Item deleted cleanly from Live Supabase DB.' });
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message });
    }
  };

  const allSkillsInCurrentGrade = (curriculum?.topics || []).flatMap((t) => t.skills || []);

  return (
    <div className="space-y-6">
      <SpringCelebrationBurst triggerKey={burstKey} />

      {/* Live Supabase Status Header */}
      <SpringCard hoverLift={false} className="overflow-hidden rounded-3xl card-elevated">
        <div className="bg-[#132645] px-5 sm:px-6 py-5 text-white flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-[11px] font-extrabold text-emerald-200 mb-2">
              <Database className="h-3.5 w-3.5" /> LIVE SUPABASE DB + STORAGE SYNC (NO LOCALSTORAGE)
            </div>
            <h1 className="font-serif-display text-2xl sm:text-3xl font-bold">
              IPS Teacher &amp; Admin Upload Portal
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Upload Videos, PDFs, Reading/Listening/Speaking/Writing lessons, Practice Questions &amp; Quizzes directly to Live Supabase so mobile &amp; web stay synced.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 p-3 text-xs space-y-1">
            <label htmlFor="admin-target-grade" className="block font-bold text-amber-300">
              Target Class (KG1 – Grade 9)
            </label>
            <select
              id="admin-target-grade"
              name="adminTargetGrade"
              value={formGrade}
              onChange={(e) => setFormGrade(coerceGrade(e.target.value, 4))}
              className="rounded-xl bg-[#0d7377] text-white px-3 py-2 text-xs font-extrabold outline-none"
            >
              {(gradesOverview || []).map((g) => (
                <option key={g.grade} value={g.grade} className="bg-slate-900">
                  {g.label} — {g.band}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="p-4 flex flex-wrap gap-2 bg-[var(--surface-soft)] border-b border-[var(--border)]">
          {ADMIN_SECTIONS.map((s) => {
            const Icon = s.icon;
            const active = section === s.id;
            return (
              <SpringButton
                key={s.id}
                onClick={() => {
                  setSection(s.id);
                  setStatusMsg(null);
                }}
                className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-extrabold transition ${
                  active ? 'bg-[#0d7377] text-white shadow' : 'bg-[var(--surface)] border border-[var(--border)] hover:border-[#0d7377]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{s.label}</span>
              </SpringButton>
            );
          })}
        </div>

        <div className="p-5 sm:p-6">
          {statusMsg && (
            <div
              className={`mb-5 flex items-center gap-2.5 rounded-2xl border p-3.5 text-xs font-bold ${
                statusMsg.type === 'success'
                  ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                  : 'border-rose-300 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
              }`}
            >
              {statusMsg.type === 'success' ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertCircle className="h-4 w-4 shrink-0" />}
              <span>{statusMsg.text}</span>
            </div>
          )}

          {/* 1. Upload File / Media */}
          {section === 'file' && (
            <form onSubmit={handleUploadFileSubmit} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="res-target-tab" className="block text-xs font-bold mb-1">Show Inside Module</label>
                <select
                  id="res-target-tab"
                  name="resTargetTab"
                  value={targetTab}
                  onChange={(e) => setTargetTab(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm font-semibold"
                >
                  {TARGET_TABS.map((t) => (
                    <option key={t.id} value={t.id}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="res-type" className="block text-xs font-bold mb-1">Resource File Type</label>
                <select
                  id="res-type"
                  name="resType"
                  value={resourceType}
                  onChange={(e) => setResourceType(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm font-semibold"
                >
                  <option value="pdf">📄 PDF Document / Worksheet</option>
                  <option value="video">🎬 Video Lesson (MP4 / WebM)</option>
                  <option value="audio">🎧 Audio Track (MP3 / WAV)</option>
                  <option value="image">🖼️ Diagram / Poster (PNG / JPG)</option>
                  <option value="link">🔗 External Link / Video URL</option>
                </select>
              </div>
              <div>
                <label htmlFor="res-title" className="block text-xs font-bold mb-1">Lesson / File Title *</label>
                <input
                  id="res-title"
                  name="resTitle"
                  required
                  type="text"
                  value={resTitle}
                  onChange={(e) => setResTitle(e.target.value)}
                  placeholder="e.g., Cambridge Primary Maths Worksheet 1"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="res-code" className="block text-xs font-bold mb-1">Cambridge Code (Optional)</label>
                <input
                  id="res-code"
                  name="resCode"
                  type="text"
                  value={resCode}
                  onChange={(e) => setResCode(e.target.value)}
                  placeholder="e.g., 3Nf.01 or 0059-5CT"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="res-file" className="block text-xs font-bold mb-1">Select File from Computer / Mobile (Uploaded to Supabase Storage)</label>
                <input
                  id="res-file"
                  name="resFile"
                  type="file"
                  accept="video/*,audio/*,image/*,.pdf,.doc,.docx"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  className="w-full rounded-xl border border-dashed border-[#0d7377] bg-teal-50/40 dark:bg-teal-950/20 px-4 py-3 text-xs font-semibold"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="res-external-url" className="block text-xs font-bold mb-1">OR Paste Public Video / PDF URL</label>
                <input
                  id="res-external-url"
                  name="resExternalUrl"
                  type="url"
                  value={resExternalUrl}
                  onChange={(e) => setResExternalUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="res-desc" className="block text-xs font-bold mb-1">Description / Student Instructions</label>
                <input
                  id="res-desc"
                  name="resDesc"
                  type="text"
                  value={resDesc}
                  onChange={(e) => setResDesc(e.target.value)}
                  placeholder="Short guide for students..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="res-arabic" className="block text-xs font-bold mb-1">Arabic Hint (Optional)</label>
                <input
                  id="res-arabic"
                  name="resArabic"
                  dir="rtl"
                  type="text"
                  value={resArabic}
                  onChange={(e) => setResArabic(e.target.value)}
                  placeholder="تلميح بالعربية..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <SpringButton
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0d7377] px-6 py-3 text-sm font-extrabold text-white shadow-md hover:bg-[#09595c] disabled:opacity-50"
                >
                  <UploadCloud className="h-4 w-4" />
                  <span>{submitting ? 'Uploading to Live Supabase...' : `Upload to ${gradeLabel(formGrade)} (Live DB)`}</span>
                </SpringButton>
              </div>
            </form>
          )}

          {/* 2. Add Custom Question */}
          {section === 'question' && (
            <form onSubmit={handleCreateQuestion} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold mb-1">Target Skill (for SmartScore Practice)</label>
                <select
                  value={qSkillId}
                  onChange={(e) => setQSkillId(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm font-semibold"
                >
                  {allSkillsInCurrentGrade.map((sk) => (
                    <option key={sk.id} value={sk.id}>{sk.code}: {sk.title}</option>
                  ))}
                  <option value={`custom-g${formGrade}`}>General {gradeLabel(formGrade)} Question Bank</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Answer Format</label>
                <select
                  value={qType}
                  onChange={(e) => setQType(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm font-semibold"
                >
                  <option value="choice">Multiple Choice (A/B/C/D)</option>
                  <option value="input">Typed Answer Box</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">Question Prompt *</label>
                <input
                  required
                  type="text"
                  value={qPrompt}
                  onChange={(e) => setQPrompt(e.target.value)}
                  placeholder="e.g., What is 3/4 expressed as a percentage?"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              {qType === 'choice' && (
                <div>
                  <label className="block text-xs font-bold mb-1">Choices (Comma separated)</label>
                  <input
                    type="text"
                    value={qChoices}
                    onChange={(e) => setQChoices(e.target.value)}
                    placeholder="25%, 50%, 75%, 90%"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-bold mb-1">Exact Correct Answer *</label>
                <input
                  required
                  type="text"
                  value={qAnswer}
                  onChange={(e) => setQAnswer(e.target.value)}
                  placeholder="e.g., 75%"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Gentle Hint</label>
                <input
                  type="text"
                  value={qHint}
                  onChange={(e) => setQHint(e.target.value)}
                  placeholder="Multiply top & bottom by 25..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Step-by-Step Explanation</label>
                <input
                  type="text"
                  value={qExplain}
                  onChange={(e) => setQExplain(e.target.value)}
                  placeholder="3/4 = 75/100 = 75%."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2 flex items-center gap-2">
                <input
                  id="chk-in-quiz"
                  type="checkbox"
                  checked={qInQuiz}
                  onChange={(e) => setQInQuiz(e.target.checked)}
                />
                <label htmlFor="chk-in-quiz" className="text-xs font-bold">Also include automatically in Quick Quizzes</label>
              </div>
              <div className="sm:col-span-2">
                <SpringButton
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#132645] px-6 py-3 text-sm font-extrabold text-white"
                >
                  <Plus className="h-4 w-4" /> {submitting ? 'Saving...' : 'Publish Live Question'}
                </SpringButton>
              </div>
            </form>
          )}

          {/* 3. Add L-R-S-W Lesson */}
          {section === 'english' && (
            <form onSubmit={handleCreateEnglish} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold mb-1">Core Skill Mode</label>
                <select
                  value={engMode}
                  onChange={(e) => setEngMode(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm font-semibold"
                >
                  <option value="reading">📖 Reading</option>
                  <option value="listening">🎧 Listening</option>
                  <option value="speaking">🎤 Speaking</option>
                  <option value="writing">✏️ Writing</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Cambridge Objective Code</label>
                <input
                  type="text"
                  value={engCode}
                  onChange={(e) => setEngCode(e.target.value)}
                  placeholder="e.g., 4Ri.01 or EY3.CLL"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">Lesson Title *</label>
                <input
                  required
                  type="text"
                  value={engTitle}
                  onChange={(e) => setEngTitle(e.target.value)}
                  placeholder="e.g., Exploring the Arabian Oryx Sanctuary"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">Passage / Audio Script / Speaking Prompt *</label>
                <textarea
                  required
                  rows={3}
                  value={engContent}
                  onChange={(e) => setEngContent(e.target.value)}
                  placeholder="Write the passage or spoken sentence for students..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] p-3.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Comprehension Check Question (Optional)</label>
                <input
                  type="text"
                  value={engQuestion}
                  onChange={(e) => setEngQuestion(e.target.value)}
                  placeholder="Where did the story happen?"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Choices (Comma separated)</label>
                <input
                  type="text"
                  value={engChoices}
                  onChange={(e) => setEngChoices(e.target.value)}
                  placeholder="The desert reserve, A snowy mountain, A submarine"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Correct Choice</label>
                <input
                  type="text"
                  value={engAnswer}
                  onChange={(e) => setEngAnswer(e.target.value)}
                  placeholder="The desert reserve"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Arabic Vocabulary Hint</label>
                <input
                  dir="rtl"
                  type="text"
                  value={engArabic}
                  onChange={(e) => setEngArabic(e.target.value)}
                  placeholder="تلميح بالعربية..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <SpringButton
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#b8862b] px-6 py-3 text-sm font-extrabold text-white"
                >
                  <Plus className="h-4 w-4" /> {submitting ? 'Saving...' : 'Save Live L·R·S·W Lesson'}
                </SpringButton>
              </div>
            </form>
          )}

          {/* 4. Add Science / Computing / Art Activity */}
          {section === 'studio' && (
            <form onSubmit={handleCreateStudio} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold mb-1">Cambridge Subject Studio</label>
                <select
                  value={stSubject}
                  onChange={(e) => setStSubject(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm font-semibold"
                >
                  <option value="science">🔬 Science (0097 / 0893)</option>
                  <option value="computing">💻 Computing (0059 / 0860)</option>
                  <option value="art">🎨 Art &amp; Design (0067)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Strand Name</label>
                <input
                  type="text"
                  value={stStrand}
                  onChange={(e) => setStStrand(e.target.value)}
                  placeholder="Biology / Programming / Making"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">Activity Title *</label>
                <input
                  required
                  type="text"
                  value={stTitle}
                  onChange={(e) => setStTitle(e.target.value)}
                  placeholder="e.g., How Solar Panels Power Lights"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">Concept Summary *</label>
                <textarea
                  required
                  rows={2}
                  value={stSummary}
                  onChange={(e) => setStSummary(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] p-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Check Question *</label>
                <input
                  required
                  type="text"
                  value={stCheckQ}
                  onChange={(e) => setStCheckQ(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Choices (Comma separated)</label>
                <input
                  type="text"
                  value={stCheckChoices}
                  onChange={(e) => setStCheckChoices(e.target.value)}
                  placeholder="Light energy, Sound waves, Magnet"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Correct Choice *</label>
                <input
                  required
                  type="text"
                  value={stCheckAnswer}
                  onChange={(e) => setStCheckAnswer(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <SpringButton
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#8f1d21] px-6 py-3 text-sm font-extrabold text-white"
                >
                  <Plus className="h-4 w-4" /> {submitting ? 'Publishing...' : 'Publish to Live Studio'}
                </SpringButton>
              </div>
            </form>
          )}

          {/* 5. Add Custom Video Skill */}
          {section === 'skill' && (
            <form onSubmit={handleCreateSkill} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold mb-1">Subject</label>
                <select
                  value={skSubject}
                  onChange={(e) => setSkSubject(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm font-semibold"
                >
                  <option value="math">Mathematics (0096 / 0862)</option>
                  <option value="computing">Computing (0059 / 0860)</option>
                  <option value="science">Science (0097 / 0893)</option>
                  <option value="english">English (0058 / 0861)</option>
                  <option value="art">Art &amp; Design (0067)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Skill Title *</label>
                <input
                  required
                  type="text"
                  value={skTitle}
                  onChange={(e) => setSkTitle(e.target.value)}
                  placeholder="e.g., Divide fractions with area models"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Video Lesson Subtitle / Hook</label>
                <input
                  type="text"
                  value={skVideoTitle}
                  onChange={(e) => setSkVideoTitle(e.target.value)}
                  placeholder="Watch how to split thirds step by step!"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Upload Video File (Optional)</label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setSkVideoFile(e.target.files?.[0] || null)}
                  className="w-full rounded-xl border border-dashed border-[#0d7377] bg-[var(--surface-soft)] px-3 py-2 text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">OR Paste External Video MP4 URL</label>
                <input
                  type="url"
                  value={skVideoUrl}
                  onChange={(e) => setSkVideoUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">Key Teaching Step Note</label>
                <input
                  type="text"
                  value={skStepNote}
                  onChange={(e) => setSkStepNote(e.target.value)}
                  placeholder="Step 1: Keep the first fraction, flip the divisor..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <SpringButton
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#0d7377] px-6 py-3 text-sm font-extrabold text-white"
                >
                  <Plus className="h-4 w-4" /> {submitting ? 'Creating Skill...' : 'Create Video Skill in Live DB'}
                </SpringButton>
              </div>
            </form>
          )}
        </div>
      </SpringCard>

      {/* Live Supabase Uploaded Content Manager */}
      <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif-display text-xl font-bold">Live Uploaded Content Library (Supabase)</h2>
            <p className="text-xs text-[var(--muted)]">
              Synced immediately across desktop &amp; mobile devices — zero browser localStorage used.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              id="admin-filter-grade"
              name="adminFilterGrade"
              aria-label="Filter uploaded content by class"
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2 text-xs font-bold"
            >
              <option value="all">All Classes (KG1–G9)</option>
              {(gradesOverview || []).map((g) => (
                <option key={g.grade} value={g.grade}>{g.label}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={loadUploads}
              className="rounded-xl border border-[var(--border)] p-2 hover:bg-[var(--surface-soft)]"
              aria-label="Refresh live uploads"
            >
              <RefreshCw className={`h-4 w-4 ${loadingList ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Uploaded Files */}
        <div className="space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#0d7377]">
            Uploaded Files &amp; Media ({uploads.resources?.length || 0})
          </p>
          {(uploads.resources || []).length === 0 ? (
            <p className="rounded-2xl bg-[var(--surface-soft)] p-4 text-xs text-[var(--muted)]">
              No files uploaded yet for this filter. Use the form above to upload PDFs, videos, audio tracks, or images to live Supabase!
            </p>
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {uploads.resources.map((r) => (
                <div key={r.id} className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-extrabold text-[#0d7377] uppercase">
                      <span>{gradeLabel(r.grade)}</span>
                      <span>• {r.target_tab}</span>
                      <span>• {r.resource_type}</span>
                    </div>
                    <p className="text-sm font-bold truncate">{r.title}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={r.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg bg-[#132645] p-2 text-white"
                      title="Open file"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDelete('resource', r.id)}
                      className="rounded-lg bg-rose-100 dark:bg-rose-900/40 p-2 text-rose-700 dark:text-rose-200"
                      title="Delete from Supabase"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Custom Questions + LRSW + Studio + Custom Skills summary */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 pt-2 border-t border-[var(--border)]">
          {[
            { title: 'Practice / Quiz Qs', kind: 'question', items: uploads.questions || [], getTitle: (x) => x.prompt },
            { title: 'L·R·S·W Lessons', kind: 'english', items: uploads.englishItems || [], getTitle: (x) => `${x.mode}: ${x.title}` },
            { title: 'Sci / Comp / Art', kind: 'studio', items: uploads.studioItems || [], getTitle: (x) => `${x.subject}: ${x.title}` },
            { title: 'Video Skills', kind: 'skill', items: uploads.customSkills || [], getTitle: (x) => x.title }
          ].map((grp) => (
            <div key={grp.kind} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3 space-y-2">
              <p className="text-xs font-extrabold text-[#132645] dark:text-amber-300">
                {grp.title} ({grp.items.length})
              </p>
              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {grp.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-2 rounded-xl bg-[var(--surface)] px-2.5 py-1.5 text-xs">
                    <span className="truncate font-semibold">{gradeLabel(item.grade)} • {grp.getTitle(item)}</span>
                    <button
                      type="button"
                      onClick={() => handleDelete(grp.kind, item.id)}
                      className="text-rose-600 hover:text-rose-800 shrink-0"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
                {grp.items.length === 0 && (
                  <p className="text-[11px] text-[var(--muted)]">None added yet</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </SpringCard>
    </div>
  );
}
