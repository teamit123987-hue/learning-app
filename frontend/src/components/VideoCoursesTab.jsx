import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  Captions,
  CheckCircle2,
  Sparkles,
  Target,
  Film,
  Gamepad2,
  X,
  ArrowRight
} from 'lucide-react';
import {
  FileText,
  ExternalLink
} from 'lucide-react';
import {
  SpringCard,
  SpringButton,
  SpringModal,
  SpringTrailList,
  SpringProgressBar
} from './SpringPrimitives';
import { MathVisuals } from './MathVisuals';
import { gradeLabel, gradeShort } from '../lib/api';
import { useI18n } from '../lib/i18n';
import { speakText, stopSpeaking, playChime, unlockAudio } from '../lib/speech';

const GRADE_BADGE_COLORS = [
  '#e67e22', '#0d9488', '#00a99d', '#f59e0b', '#e11d48', '#2563eb', '#7c3aed',
  '#059669', '#ea580c', '#0284c7', '#4f46e5'
];

export function VideoCoursesTab({
  curriculum,
  gradesOverview,
  activeGrade,
  skillProgress,
  arabicHints,
  audioEnabled,
  onSelectGrade,
  onJumpTab,
  onPracticeSkill,
  onVideoComplete
}) {
  const { isAr, t, tGrade, tShortGrade } = useI18n();
  const [activeVideo, setActiveVideo] = useState(null);
  const [filterQuery, setFilterQuery] = useState('');

  // Modal Player State
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [speed, setSpeed] = useState(1.0);
  const [showCaptions, setShowCaptions] = useState(true);
  const [checkpointAnswered, setCheckpointAnswered] = useState(false);
  const [checkpointChoice, setCheckpointChoice] = useState(null);
  const [selectedKeyword, setSelectedKeyword] = useState(null);
  const [completedToast, setCompletedToast] = useState('');
  const lastSpokenIdxRef = useRef(-1);
  const videoRef = useRef(null);

  const topics = curriculum?.topics || [];
  const allSkills = topics.flatMap((t) => t.skills);
  const watchedCount = allSkills.filter((s) => skillProgress?.[s.id]?.video_completed).length;

  useEffect(() => {
    if (!activeVideo || !isPlaying || activeVideo.videoUrl) return;

    const intervalMs = 250;
    const timer = setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + (intervalMs / 1000) * speed;
        const duration = activeVideo.videoDurationSec || 32;
        const cpSec = activeVideo.checkpointSec || Math.round(duration / 2);

        if (!checkpointAnswered && prev < cpSec && next >= cpSec) {
          setIsPlaying(false);
          stopSpeaking();
          playChime('step', audioEnabled);
          return cpSec;
        }

        if (next >= duration) {
          setIsPlaying(false);
          stopSpeaking();
          handleFinishVideo(activeVideo.id);
          return duration;
        }
        return next;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [activeVideo, isPlaying, speed, checkpointAnswered, audioEnabled]);

  // Speak subtitle lines automatically as interactive whiteboard advances
  useEffect(() => {
    if (!activeVideo || !isPlaying || !audioEnabled || activeVideo.videoUrl) return;
    const steps = activeVideo.subtitleSteps || [];
    if (!steps.length) return;
    let currentIdx = 0;
    for (let i = 0; i < steps.length; i++) {
      if (currentTime >= steps[i].time) currentIdx = i;
    }
    if (currentIdx !== lastSpokenIdxRef.current) {
      lastSpokenIdxRef.current = currentIdx;
      if (currentIdx > 0) playChime('step', audioEnabled);
      speakText(steps[currentIdx]?.text || '', { rate: speed, enabled: audioEnabled });
    }
  }, [activeVideo, isPlaying, currentTime, speed, audioEnabled]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = !audioEnabled;
      videoRef.current.volume = audioEnabled ? 1.0 : 0;
      videoRef.current.playbackRate = speed;
    }
  }, [audioEnabled, speed, activeVideo]);

  const handleOpenVideo = (skill) => {
    unlockAudio();
    playChime('step', audioEnabled);
    setActiveVideo(skill);
    setCurrentTime(0);
    setIsPlaying(true);
    setCheckpointAnswered(false);
    setCheckpointChoice(null);
    setSelectedKeyword(null);
    setCompletedToast('');

    const firstText = skill?.subtitleSteps?.[0]?.text || skill?.videoTitle;
    if (!skill?.videoUrl && firstText && audioEnabled) {
      lastSpokenIdxRef.current = 0;
      speakText(firstText, { rate: speed, enabled: true });
    } else {
      lastSpokenIdxRef.current = -1;
      stopSpeaking();
    }
  };

  const handleToggleLessonPlay = () => {
    unlockAudio();
    if (activeVideo?.videoUrl && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.muted = !audioEnabled;
        videoRef.current.volume = audioEnabled ? 1.0 : 0;
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    const willReset = currentTime >= (activeVideo?.videoDurationSec || 32);
    if (willReset) {
      setCurrentTime(0);
      setCheckpointAnswered(false);
      lastSpokenIdxRef.current = -1;
    }

    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);
    if (nextPlaying) {
      const steps = activeVideo?.subtitleSteps || [];
      const targetTime = willReset ? 0 : currentTime;
      let idx = 0;
      for (let i = 0; i < steps.length; i++) {
        if (targetTime >= steps[i].time) idx = i;
      }
      lastSpokenIdxRef.current = idx;
      const line = steps[idx]?.text || activeVideo?.videoTitle;
      if (line) speakText(line, { rate: speed, enabled: audioEnabled });
    } else {
      stopSpeaking();
    }
  };

  const handleCloseVideo = () => {
    setIsPlaying(false);
    stopSpeaking();
    setActiveVideo(null);
  };

  const handleFinishVideo = async (skillId) => {
    playChime('star', audioEnabled);
    const res = await onVideoComplete(skillId, 2);
    if (res?.starsEarned > 0) {
      setCompletedToast(`Video complete! +${res.starsEarned} Golden Stars earned!`);
    } else {
      setCompletedToast('Video lesson completed! Ready to practice for SmartScore 100.');
    }
  };

  const handleAnswerCheckpoint = (choice) => {
    if (!activeVideo?.checkpoint) return;
    setCheckpointChoice(choice);
    if (choice === activeVideo.checkpoint.answer) {
      playChime('success', audioEnabled);
      setCheckpointAnswered(true);
    } else {
      playChime('error', audioEnabled);
    }
  };

  const getCurrentSubtitle = () => {
    if (!activeVideo?.subtitleSteps?.length) return null;
    let active = activeVideo.subtitleSteps[0];
    for (const step of activeVideo.subtitleSteps) {
      if (currentTime >= step.time) active = step;
    }
    return active;
  };

  const currentSubtitle = getCurrentSubtitle();
  const isAtCheckpoint =
    activeVideo &&
    !checkpointAnswered &&
    Math.abs(currentTime - (activeVideo.checkpointSec || 16)) < 0.6 &&
    !isPlaying &&
    currentTime > 1;

  const filteredTopics = topics
    .map((topic) => ({
      ...topic,
      skills: topic.skills.filter((s) =>
        !filterQuery.trim()
          ? true
          : `${s.title} ${s.videoTitle} ${s.code} ${topic.title}`.toLowerCase().includes(filterQuery.toLowerCase())
      )
    }))
    .filter((t) => t.skills.length > 0);

  return (
    <div className="space-y-6">
      {/* IXL-inspired Header + Grade Circle Rail + Resource Count Pills */}
      <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0d7377]">
              <Film className="h-4 w-4" />
              <span>{curriculum?.stage || `Cambridge Stage ${activeGrade}`}</span>
            </div>
            <h1 className="mt-1 font-serif-display text-2xl sm:text-3xl font-bold text-[#0d7377] dark:text-teal-300">
              {tGrade(activeGrade)} • {t('tabVideos')}
            </h1>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {t('guideVideos')}
            </p>
          </div>

          {/* Resource Pills matching IXL */}
          <div className="flex flex-wrap items-center gap-2.5">
            <SpringButton
              onClick={() => onJumpTab('practice')}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-2 text-xs font-bold hover:border-[#0d7377]"
            >
              <Target className="h-4 w-4 text-sky-600" />
              <span>{allSkills.length} {isAr ? 'مهارة' : 'skills'}</span>
            </SpringButton>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#0d7377] bg-teal-50 dark:bg-teal-900/40 px-4 py-2 text-xs font-extrabold text-[#0d7377] dark:text-teal-200">
              <Film className="h-4 w-4" />
              <span>{allSkills.length} {isAr ? `دروس (${watchedCount} مشاهَد)` : `videos (${watchedCount} watched)`}</span>
            </span>
            <SpringButton
              onClick={() => onJumpTab('games')}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-2 text-xs font-bold hover:border-[#0d7377]"
            >
              <Gamepad2 className="h-4 w-4 text-rose-600" />
              <span>{isAr ? '٣ ألعاب' : '3 games'}</span>
            </SpringButton>
          </div>
        </div>

        {/* IXL-style Color-Coded Circular Grade Switcher + Search Filter */}
        <div className="mt-5 flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 px-1">
            <span className="text-xs font-extrabold uppercase tracking-wide text-[var(--muted)] mr-1 shrink-0">
              {isAr ? 'الصفوف:' : 'Grades:'}
            </span>
            {(gradesOverview || []).map((g, idx) => {
              const isActive = g.grade === activeGrade;
              const bg = GRADE_BADGE_COLORS[idx % GRADE_BADGE_COLORS.length];
              const badgeText = g.grade < 1 ? (tShortGrade(g.grade) || g.shortLabel || gradeShort(g.grade)) : String(g.grade);
              return (
                <SpringButton
                  key={g.grade}
                  onClick={() => onSelectGrade(g.grade)}
                  title={`${tGrade(g.grade)}`}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold transition ${
                    isActive
                      ? 'scale-110 text-white shadow-md'
                      : 'text-white/95 opacity-80 hover:opacity-100'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${
                      isActive ? 'ring-2 ring-offset-2 ring-[#132645] dark:ring-amber-400' : ''
                    }`}
                    style={{ backgroundColor: bg }}
                  >
                    {badgeText}
                  </span>
                </SpringButton>
              );
            })}
          </div>

          <input
            id="video-topic-filter"
            name="videoTopicFilter"
            type="search"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder={isAr ? 'ابحث في المواضيع أو الدروس...' : 'Filter Grade topics or videos...'}
            className="w-full sm:w-64 rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-2 text-xs font-semibold outline-none focus:border-[#0d7377]"
          />
        </div>
      </SpringCard>

      {/* Topic Columns matching IXL Video Library Layout */}
      <SpringTrailList
        items={filteredTopics}
        className="grid gap-5 md:grid-cols-2"
        renderItem={(topic) => (
          <SpringCard className="rounded-3xl card-elevated p-5 space-y-4">
            <div className="flex items-start justify-between gap-2 border-b border-[var(--border)] pb-3">
              <div>
                <h2 className="text-lg font-extrabold text-[#6d28d9] dark:text-violet-300">
                  {topic.letter}. {topic.title}
                </h2>
                <p className="text-xs font-semibold text-[var(--muted)]">{topic.cambridgeStrand}</p>
              </div>
              <span className="rounded-full bg-[var(--surface-soft)] border border-[var(--border)] px-2.5 py-1 text-[11px] font-bold text-[var(--muted)]">
                {topic.skills.length} {isAr ? 'دروس' : topic.skills.length === 1 ? 'video' : 'videos'}
              </span>
            </div>

            <div className="space-y-3">
              {topic.skills.map((skill) => {
                const prog = skillProgress?.[skill.id];
                const watched = Boolean(prog?.video_completed);
                const score = prog?.smart_score || 0;
                return (
                  <div
                    key={skill.id}
                    className="group flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3 transition hover:border-[#0d7377]"
                  >
                    {/* Thumbnail with centered Play Icon like IXL */}
                    <button
                      type="button"
                      onClick={() => handleOpenVideo(skill)}
                      className="relative flex h-24 w-full sm:w-36 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#132645] to-[#0d7377] text-white shadow-sm"
                    >
                      <span className="text-xs font-extrabold opacity-80 px-2 text-center">
                        {skill.code}
                      </span>
                      <span className="absolute inset-0 flex items-center justify-center bg-black/15 group-hover:bg-black/5 transition">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#132645] shadow-md group-hover:scale-110 transition-transform">
                          <Play className="h-4 w-4 fill-current ml-0.5" />
                        </span>
                      </span>
                      <span className="absolute bottom-1.5 right-1.5 rounded bg-black/65 px-1.5 py-0.5 text-[10px] font-bold">
                        0:{skill.videoDurationSec}
                      </span>
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-slate-200/80 dark:bg-slate-700 px-1.5 py-0.5 text-[10px] font-extrabold text-[var(--muted)]">
                          {skill.code}
                        </span>
                        <span className="text-[11px] font-semibold text-[var(--muted)]">
                          {skill.cambridgeCode}
                        </span>
                        {watched && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-900/50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" /> Watched
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenVideo(skill)}
                        className="mt-1 block text-left text-sm font-extrabold text-[var(--ink)] hover:text-[#0d7377] line-clamp-2"
                      >
                        {skill.videoTitle}
                      </button>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[var(--muted)]">
                          {t('smartScore')}: <strong className="text-[#0d7377] dark:text-teal-300">{score}/100</strong>
                        </span>
                        <div className="flex items-center gap-2">
                          <SpringButton
                            onClick={() => handleOpenVideo(skill)}
                            className="rounded-full bg-[#132645] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#1e3a68]"
                          >
                            {t('watchVideo')}
                          </SpringButton>
                          <SpringButton
                            onClick={() => onPracticeSkill(skill.id)}
                            className="rounded-full border border-[#0d7377] px-3 py-1.5 text-[11px] font-bold text-[#0d7377] dark:text-teal-300 hover:bg-[#0d7377] hover:text-white"
                          >
                            {t('practiceArrow')}
                          </SpringButton>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </SpringCard>
        )}
      />

      {/* Uploaded Teacher Video / PDF Resources from Live Supabase */}
      {(curriculum?.uploadedResources || []).filter((r) => r.target_tab === 'videos' || r.target_tab === 'worksheets').length > 0 && (
        <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 space-y-3 border-l-4 border-l-[#0d7377]">
          <h3 className="font-serif-display text-lg font-bold flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#b8862b]" /> Extra Class Materials • {gradeLabel(activeGrade)}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(curriculum?.uploadedResources || [])
              .filter((r) => r.target_tab === 'videos' || r.target_tab === 'worksheets')
              .map((r) => (
                <div key={r.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[10.5px] font-extrabold uppercase text-[#0d7377]">
                        {r.resource_type} {r.cambridge_code ? `• ${r.cambridge_code}` : ''}
                      </span>
                      <p className="text-sm font-bold truncate">{r.title}</p>
                    </div>
                    <a
                      href={r.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 rounded-lg bg-[#132645] px-2.5 py-1.5 text-[11px] font-bold text-white inline-flex items-center gap-1"
                    >
                      <FileText className="h-3 w-3" /> Open <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  {r.resource_type === 'video' && <video controls src={r.file_url} className="w-full max-h-40 rounded-xl bg-black" />}
                  {r.resource_type === 'image' && <img src={r.file_url} alt={r.title} className="w-full max-h-36 object-cover rounded-xl" />}
                  {r.description && <p className="text-xs text-[var(--muted)]">{r.description}</p>}
                </div>
              ))}
          </div>
        </SpringCard>
      )}

      {/* Interactive Video Modal matching IXL Video Player + Interactive Pause + Golden Keywords */}
      <SpringModal isOpen={Boolean(activeVideo)} onClose={handleCloseVideo} maxWidth="max-w-3xl">
        {activeVideo && (
          <div className="bg-[var(--surface)] text-[var(--ink)]">
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-soft)] px-5 py-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="rounded-lg bg-[#0d7377] px-2 py-1 text-xs font-extrabold text-white">
                  {activeVideo.code}
                </span>
                <h3 className="truncate text-sm sm:text-base font-extrabold">{activeVideo.videoTitle}</h3>
              </div>
              <button
                type="button"
                onClick={handleCloseVideo}
                aria-label="Close video modal"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-500 text-white shadow hover:bg-lime-600"
              >
                <X className="h-4 w-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Interactive Whiteboard Stage */}
            <div className="p-5 space-y-4">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#132645] via-[#1b365d] to-[#0d7377] p-5 text-white min-h-[250px] flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-white/15 px-3 py-1 font-bold">
                    🎓 Teacher Guide • Cambridge {activeVideo.cambridgeCode}
                  </span>
                  <span className="rounded-full bg-amber-400/20 border border-amber-300/30 px-3 py-1 font-bold text-amber-200">
                    {speed}× Speed
                  </span>
                </div>

                {/* Live Visual Math Whiteboard OR Uploaded Video Player */}
                {activeVideo.videoUrl ? (
                  <div className="my-2 overflow-hidden rounded-2xl bg-black shadow-lg">
                    <video
                      ref={videoRef}
                      src={activeVideo.videoUrl}
                      controls
                      autoPlay
                      playsInline
                      muted={!audioEnabled}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onEnded={() => handleFinishVideo(activeVideo.id)}
                      className="w-full max-h-64 mx-auto"
                    />
                  </div>
                ) : (
                  <div className="my-3 flex flex-col sm:flex-row items-center justify-center gap-5">
                    <div className="rounded-2xl bg-white/95 text-[#1c2434] p-3 shadow-xl">
                      <MathVisuals visual={activeVideo.example?.visual} />
                    </div>
                    <div className="text-center sm:text-left max-w-xs">
                      <p className="text-xs uppercase tracking-wider text-amber-300 font-bold">Key Example</p>
                      <p className="mt-1 text-base font-extrabold text-white">
                        {activeVideo.example?.prompt}
                      </p>
                      <p className="mt-1 text-xs text-slate-200">
                        Answer: <strong className="text-amber-300">{activeVideo.example?.answer}</strong>
                      </p>
                    </div>
                  </div>
                )}

                {/* Captions Overlay */}
                {showCaptions && currentSubtitle && (
                  <div className="rounded-xl bg-black/55 px-4 py-2.5 text-center backdrop-blur-xs">
                    <p className="text-sm font-semibold leading-relaxed text-white">
                      {currentSubtitle.text}
                    </p>
                  </div>
                )}

                {/* Interactive Pause Overlay (from learning-app-tau-seven) */}
                {isAtCheckpoint && activeVideo.checkpoint && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs">
                    <div className="w-full max-w-md rounded-2xl bg-[var(--surface)] p-5 text-[var(--ink)] shadow-2xl border-2 border-amber-400">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800">
                          <Sparkles className="h-3.5 w-3.5" /> Interactive Pause (+2 ⭐)
                        </span>
                        <button
                          type="button"
                          onClick={() => speakText(activeVideo.checkpoint.question, { enabled: audioEnabled })}
                          className="rounded-lg bg-[#0d7377] p-1.5 text-white"
                          aria-label="Read checkpoint question"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-3 text-sm font-extrabold">{activeVideo.checkpoint.question}</p>
                      <div className="mt-3 grid gap-2">
                        {activeVideo.checkpoint.choices.map((c) => {
                          const isPicked = checkpointChoice === c;
                          const isRight = c === activeVideo.checkpoint.answer;
                          return (
                            <button
                              key={c}
                              type="button"
                              onClick={() => handleAnswerCheckpoint(c)}
                              className={`rounded-xl border px-3.5 py-2 text-left text-xs font-bold transition ${
                                isPicked && !isRight
                                  ? 'border-rose-400 bg-rose-50 text-rose-700'
                                  : 'border-[var(--border)] bg-[var(--surface-soft)] hover:border-[#0d7377]'
                              }`}
                            >
                              {c}
                            </button>
                          );
                        })}
                      </div>
                      {checkpointChoice && checkpointChoice !== activeVideo.checkpoint.answer && (
                        <p className="mt-2 text-xs font-bold text-rose-600">Try again! Think about the visual example.</p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Timeline & Star Checkpoint Marker */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[var(--muted)] mb-1">
                  <span>{Math.floor(currentTime)}s</span>
                  <span className="text-amber-600">★ Pause at {activeVideo.checkpointSec}s</span>
                  <span>{activeVideo.videoDurationSec}s</span>
                </div>
                <input
                  id="video-timeline-slider"
                  name="videoTimeline"
                  type="range"
                  min={0}
                  max={activeVideo.videoDurationSec}
                  step={0.5}
                  value={currentTime}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setCurrentTime(val);
                    if (val < activeVideo.checkpointSec) setCheckpointAnswered(false);
                  }}
                  aria-label="Lesson timeline"
                  className="w-full accent-[#0d7377] cursor-pointer"
                />
              </div>

              {/* Kaltura/IXL-style Player Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <SpringButton
                    onClick={handleToggleLessonPlay}
                    className="inline-flex items-center gap-2 rounded-full bg-[#132645] px-4 py-2 text-xs font-bold text-white"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isPlaying ? (isAr ? 'إيقاف مؤقت' : 'Pause') : currentTime >= activeVideo.videoDurationSec ? (isAr ? 'إعادة التشغيل' : 'Replay') : (isAr ? 'تشغيل الدرس' : 'Play Lesson')}</span>
                  </SpringButton>

                  <SpringButton
                    onClick={() => {
                      const voiceText = currentSubtitle?.text || activeVideo.example?.prompt || activeVideo.videoTitle;
                      playChime('step', true);
                      speakText(voiceText, { rate: speed, enabled: true });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0d7377] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>{isAr ? 'استمع للشرح' : 'Hear Voice'}</span>
                  </SpringButton>

                  <SpringButton
                    onClick={() => setCurrentTime((t) => Math.max(0, t - 10))}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-3 py-2 text-xs font-bold"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> -10s
                  </SpringButton>

                  <SpringButton
                    onClick={() => setCurrentTime((t) => Math.min(activeVideo.videoDurationSec, t + 10))}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-3 py-2 text-xs font-bold"
                  >
                    +10s <RotateCw className="h-3.5 w-3.5" />
                  </SpringButton>

                  <SpringButton
                    onClick={() => setSpeed((s) => (s === 1 ? 0.75 : s === 0.75 ? 1.25 : 1))}
                    className="rounded-full border border-teal-500/40 bg-teal-50 dark:bg-teal-900/30 px-3 py-2 text-xs font-extrabold text-[#0d7377] dark:text-teal-300"
                  >
                    {speed === 0.75 ? '🐢 0.75× Slow' : speed === 1.25 ? '⚡ 1.25× Fast' : '1.0× Normal'}
                  </SpringButton>

                  <SpringButton
                    onClick={() => setShowCaptions((c) => !c)}
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-2 text-xs font-bold ${
                      showCaptions ? 'border-[#0d7377] bg-[#0d7377] text-white' : 'border-[var(--border)]'
                    }`}
                  >
                    <Captions className="h-3.5 w-3.5" /> CC
                  </SpringButton>
                </div>

                <SpringButton
                  onClick={() => {
                    const id = activeVideo.id;
                    handleCloseVideo();
                    onPracticeSkill(id);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-lime-600 px-4 py-2 text-xs font-extrabold text-white shadow hover:bg-lime-700"
                >
                  <span>Practice This Skill</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </SpringButton>
              </div>

              {completedToast && (
                <div className="rounded-2xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 px-4 py-2.5 text-xs font-extrabold text-emerald-800 dark:text-emerald-200">
                  🌟 {completedToast}
                </div>
              )}

              {/* Tappable Golden Vocabulary Cards */}
              {activeVideo.keywords?.length > 0 && (
                <div className="border-t border-[var(--border)] pt-3">
                  <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">
                    Tap Golden Words to Hear & Learn
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeVideo.keywords.map((kw) => (
                      <button
                        key={kw.word}
                        type="button"
                        onClick={() => {
                          setSelectedKeyword(kw);
                          speakText(`${kw.word}. ${kw.def}`, { enabled: audioEnabled });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-900/30 px-3 py-1.5 text-xs font-bold text-amber-900 dark:text-amber-200 hover:bg-amber-100"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>{kw.word}</span>
                        {arabicHints && kw.arabic && (
                          <span className="text-[11px] opacity-80">({kw.arabic})</span>
                        )}
                      </button>
                    ))}
                  </div>
                  {selectedKeyword && (
                    <div className="mt-2 rounded-xl bg-[#132645] px-4 py-2.5 text-xs text-white flex items-center justify-between">
                      <div>
                        <span className="font-extrabold text-amber-300">{selectedKeyword.word}: </span>
                        <span>{selectedKeyword.def}</span>
                      </div>
                      <button type="button" onClick={() => setSelectedKeyword(null)} className="text-white/70 hover:text-white ml-3">
                        ✕
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </SpringModal>
    </div>
  );
}
