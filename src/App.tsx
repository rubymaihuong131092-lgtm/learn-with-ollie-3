import React, {useEffect, useMemo, useState} from 'react';
import {PracticeGames} from './components/PracticeGames';
import {ReportModal} from './components/ReportModal';
import {SongsStorySection} from './components/SongsStorySection';
import {SkgLogo} from './components/SvgAssets';
import {TeacherChatWidget} from './components/TeacherChatWidget';
import {VocabularySection} from './components/VocabularySection';
import {
  CENTER_INFO,
  createInitialProgress,
  MODULE_ORDER,
  UNIT_IDS,
  UNITS_DATA,
} from './data/unitsData';
import type {
  MainTopic,
  PolaroidShot,
  RecordEventPayload,
  StudentInfo,
  UnitId,
  UnitProgress,
} from './types/ollie';
import {stopSpeaking} from './utils/audio';

const LEGACY_U1_PROGRESS_KEY = 'skg_ollie3_u1_progress';
const LEGACY_U1_STREAK_KEY = 'skg_ollie3_u1_best_streak';
const LEGACY_U1_POLAROID_KEY = 'skg_ollie3_u1_polaroids';

const STORAGE_STUDENT_KEY = 'skg_ollie3_u1_student';
const STORAGE_ACTIVE_UNIT_KEY = 'skg_ollie3_active_unit';
const STORAGE_PROGRESS_BY_UNIT_KEY = 'skg_ollie3_progress_by_unit';
const STORAGE_STREAK_BY_UNIT_KEY = 'skg_ollie3_best_streak_by_unit';
const STORAGE_POLAROIDS_BY_UNIT_KEY = 'skg_ollie3_polaroids_by_unit';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadInitialProgressByUnit(): Record<UnitId, UnitProgress> {
  const saved = loadJson<Partial<Record<UnitId, UnitProgress>> | null>(
    STORAGE_PROGRESS_BY_UNIT_KEY,
    null,
  );
  const legacyU1 = loadJson<UnitProgress | null>(LEGACY_U1_PROGRESS_KEY, null);
  return {
    unit1: saved?.unit1 || legacyU1 || createInitialProgress(),
    unit2: saved?.unit2 || createInitialProgress(),
    unit3: saved?.unit3 || createInitialProgress(),
    unit4: saved?.unit4 || createInitialProgress(),
    unit5: saved?.unit5 || createInitialProgress(),
    unit6: saved?.unit6 || createInitialProgress(),
    unit7: saved?.unit7 || createInitialProgress(),
    unit8: saved?.unit8 || createInitialProgress(),
  };
}

function loadInitialStreakByUnit(): Record<UnitId, number> {
  const saved = loadJson<Partial<Record<UnitId, number>> | null>(
    STORAGE_STREAK_BY_UNIT_KEY,
    null,
  );
  const legacyU1 = loadJson<number>(LEGACY_U1_STREAK_KEY, 0);
  return {
    unit1: typeof saved?.unit1 === 'number' ? saved.unit1 : legacyU1,
    unit2: typeof saved?.unit2 === 'number' ? saved.unit2 : 0,
    unit3: typeof saved?.unit3 === 'number' ? saved.unit3 : 0,
    unit4: typeof saved?.unit4 === 'number' ? saved.unit4 : 0,
    unit5: typeof saved?.unit5 === 'number' ? saved.unit5 : 0,
    unit6: typeof saved?.unit6 === 'number' ? saved.unit6 : 0,
    unit7: typeof saved?.unit7 === 'number' ? saved.unit7 : 0,
    unit8: typeof saved?.unit8 === 'number' ? saved.unit8 : 0,
  };
}

function loadInitialPolaroidsByUnit(): Record<UnitId, PolaroidShot[]> {
  const saved = loadJson<Partial<Record<UnitId, PolaroidShot[]>> | null>(
    STORAGE_POLAROIDS_BY_UNIT_KEY,
    null,
  );
  const legacyU1 = loadJson<PolaroidShot[]>(LEGACY_U1_POLAROID_KEY, []);
  return {
    unit1: Array.isArray(saved?.unit1) ? saved.unit1 : legacyU1,
    unit2: Array.isArray(saved?.unit2) ? saved.unit2 : [],
    unit3: Array.isArray(saved?.unit3) ? saved.unit3 : [],
    unit4: Array.isArray(saved?.unit4) ? saved.unit4 : [],
    unit5: Array.isArray(saved?.unit5) ? saved.unit5 : [],
    unit6: Array.isArray(saved?.unit6) ? saved.unit6 : [],
    unit7: Array.isArray(saved?.unit7) ? saved.unit7 : [],
    unit8: Array.isArray(saved?.unit8) ? saved.unit8 : [],
  };
}

export default function App() {
  const [activeUnitId, setActiveUnitId] = useState<UnitId>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_ACTIVE_UNIT_KEY);
      if (
        saved === 'unit1' ||
        saved === 'unit2' ||
        saved === 'unit3' ||
        saved === 'unit4' ||
        saved === 'unit5' ||
        saved === 'unit6' ||
        saved === 'unit7' ||
        saved === 'unit8'
      ) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'unit1';
  });

  const [activeTopic, setActiveTopic] = useState<MainTopic>('vocab');
  const [student, setStudent] = useState<StudentInfo | null>(() =>
    loadJson<StudentInfo | null>(STORAGE_STUDENT_KEY, null),
  );
  const [nameInput, setNameInput] = useState(student?.name || '');
  const [classInput, setClassInput] = useState(student?.className || '');
  const [showCheckIn, setShowCheckIn] = useState(() => !loadJson(STORAGE_STUDENT_KEY, null));

  const [progressByUnit, setProgressByUnit] = useState<Record<UnitId, UnitProgress>>(
    loadInitialProgressByUnit,
  );
  const [currentStreak, setCurrentStreak] = useState(0);
  const [bestStreakByUnit, setBestStreakByUnit] = useState<Record<UnitId, number>>(
    loadInitialStreakByUnit,
  );
  const [polaroidsByUnit, setPolaroidsByUnit] = useState<Record<UnitId, PolaroidShot[]>>(
    loadInitialPolaroidsByUnit,
  );
  const [reportOpen, setReportOpen] = useState(false);

  const activeUnit = UNITS_DATA[activeUnitId];
  const activeProgress = progressByUnit[activeUnitId];
  const activeBestStreak = bestStreakByUnit[activeUnitId];
  const activePolaroids = polaroidsByUnit[activeUnitId];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ACTIVE_UNIT_KEY, activeUnitId);
    } catch {
      // Ignore storage errors
    }
  }, [activeUnitId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROGRESS_BY_UNIT_KEY, JSON.stringify(progressByUnit));
    } catch {
      // Ignore storage quota errors inside sandboxed iframes
    }
  }, [progressByUnit]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_STREAK_BY_UNIT_KEY, JSON.stringify(bestStreakByUnit));
    } catch {
      // Ignore storage errors
    }
  }, [bestStreakByUnit]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_POLAROIDS_BY_UNIT_KEY, JSON.stringify(polaroidsByUnit));
    } catch {
      // Ignore storage errors
    }
  }, [polaroidsByUnit]);

  const activeStudent: StudentInfo = student || {name: 'S.K.G Student', className: 'Ollie 3'};

  const summaryByUnit = useMemo(() => {
    const calc = (u: UnitProgress) => ({
      score: MODULE_ORDER.reduce((sum, key) => sum + u[key].score, 0),
      done: MODULE_ORDER.filter((key) => u[key].done).length,
      total: MODULE_ORDER.length,
    });
    return {
      unit1: calc(progressByUnit.unit1),
      unit2: calc(progressByUnit.unit2),
      unit3: calc(progressByUnit.unit3),
      unit4: calc(progressByUnit.unit4),
      unit5: calc(progressByUnit.unit5),
      unit6: calc(progressByUnit.unit6),
      unit7: calc(progressByUnit.unit7),
      unit8: calc(progressByUnit.unit8),
    };
  }, [progressByUnit]);

  const activeSummary = summaryByUnit[activeUnitId];

  const handleRecordEvent = (payload: RecordEventPayload) => {
    setProgressByUnit((prev) => {
      const unitProg = prev[activeUnitId];
      const current = unitProg[payload.module];
      return {
        ...prev,
        [activeUnitId]: {
          ...unitProg,
          [payload.module]: {
            done: current.done || !!payload.markDone,
            score: current.score + payload.pointsDelta,
            mistakes: current.mistakes + (payload.correct ? 0 : 1),
            attempts: current.attempts + 1,
            fastStreaks: current.fastStreaks + (payload.fastStreak ? 1 : 0),
          },
        },
      };
    });
  };

  const handleTriggerStreak = (isFast: boolean) => {
    if (isFast) {
      setCurrentStreak((prev) => {
        const next = prev + 1;
        setBestStreakByUnit((bestMap) => ({
          ...bestMap,
          [activeUnitId]: Math.max(bestMap[activeUnitId], next),
        }));
        return next;
      });
    } else {
      setCurrentStreak(0);
    }
  };

  const handleCapturePolaroid = (shot: PolaroidShot) => {
    setPolaroidsByUnit((prev) => ({
      ...prev,
      [activeUnitId]: [shot, ...prev[activeUnitId]].slice(0, 12),
    }));
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    const cleanClass = classInput.trim();
    if (!cleanName || !cleanClass) return;
    const nextStudent = {name: cleanName, className: cleanClass};
    setStudent(nextStudent);
    setShowCheckIn(false);
    try {
      window.localStorage.setItem(STORAGE_STUDENT_KEY, JSON.stringify(nextStudent));
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetProgress = () => {
    const fresh = createInitialProgress();
    setProgressByUnit((prev) => ({...prev, [activeUnitId]: fresh}));
    setCurrentStreak(0);
    setBestStreakByUnit((prev) => ({...prev, [activeUnitId]: 0}));
    setPolaroidsByUnit((prev) => ({...prev, [activeUnitId]: []}));
  };

  const handleUnitSwitch = (unitId: UnitId) => {
    if (unitId === activeUnitId) return;
    stopSpeaking();
    setCurrentStreak(0);
    setActiveUnitId(unitId);
  };

  const handleTopicSwitch = (topic: MainTopic) => {
    stopSpeaking();
    setActiveTopic(topic);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Header with Official S.K.G Vector Logo, Center Info, Student Stats & Unit Switcher */}
      <header className="border-b-2 border-orange-200 bg-white sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <SkgLogo className="h-14 sm:h-16 w-auto shrink-0" />
            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-extrabold text-orange-700 leading-tight truncate">
                {CENTER_INFO.name}
              </h1>
              <p className="text-xs font-semibold text-slate-600 truncate">
                {CENTER_INFO.address} · Hotline: {CENTER_INFO.hotline}
              </p>
              <a
                href={CENTER_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-lg bg-[#1877F2]/10 hover:bg-[#1877F2]/20 border border-[#1877F2]/30 text-xs font-extrabold text-[#1558B0] transition-colors max-w-full"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-4 h-4 rounded bg-[#1877F2] text-white font-black text-[11px] leading-none shrink-0"
                >
                  f
                </span>
                <span className="truncate">Facebook Page: TRUNG TÂM NGOẠI NGỮ S.K.G ↗</span>
              </a>
              <p className="text-xs sm:text-sm font-extrabold text-orange-600 mt-1 truncate">
                {activeUnit.fullHeader}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-bold text-slate-600">
                {activeStudent.name} ·{' '}
                <span className="text-orange-700">{activeStudent.className}</span>
              </p>
              <p className="text-sm font-extrabold text-slate-900 tabular-nums">
                Score: <span className="text-orange-600">{activeSummary.score}</span> · Streak:{' '}
                <span className="text-amber-600">{currentStreak}x</span> · Done:{' '}
                <span className="text-sky-700">
                  {activeSummary.done}/{activeSummary.total}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setNameInput(student?.name || '');
                setClassInput(student?.className || '');
                setShowCheckIn((prev) => !prev);
              }}
              className="px-3.5 py-2.5 rounded-xl border border-orange-300 bg-orange-50 hover:bg-orange-100 text-xs font-extrabold text-orange-800 whitespace-nowrap"
            >
              {showCheckIn ? 'Hide Check-In' : 'Switch Student'}
            </button>

            <button
              type="button"
              onClick={() => setReportOpen(true)}
              className="px-4 sm:px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-extrabold shadow-sm transition-colors whitespace-nowrap"
            >
              Result Report (PNG / PDF)
            </button>
          </div>
        </div>

        {/* Unit Switcher Bar (Unit 1 ↔ Unit 2 ↔ Unit 3 ↔ Unit 4 ↔ Unit 5 ↔ Unit 6 ↔ Unit 7 ↔ Unit 8) */}
        <div className="border-t border-orange-100 bg-orange-50/75">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-orange-800 uppercase tracking-wide">
              <span>Select Unit · {CENTER_INFO.courseTitle}</span>
              <span className="hidden sm:inline text-slate-600 font-semibold normal-case tracking-normal">
                Unit 1 – Unit 8
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 w-full" role="tablist" aria-label="Unit Switcher">
              {UNIT_IDS.map((unitId) => {
                const u = UNITS_DATA[unitId];
                const isSelected = unitId === activeUnitId;
                const uSum = summaryByUnit[unitId];
                return (
                  <button
                    key={unitId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleUnitSwitch(unitId)}
                    className={`px-3 py-2 rounded-xl border-2 text-left transition-all flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'border-orange-600 bg-orange-600 text-white shadow-sm'
                        : 'border-orange-200 bg-white text-slate-900 hover:border-orange-400 hover:bg-orange-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold leading-tight">
                        {u.title}
                      </div>
                      <div
                        className={`text-xs font-semibold mt-0.5 ${
                          isSelected ? 'text-orange-100' : 'text-slate-500'
                        }`}
                      >
                        {u.subtitle}
                      </div>
                    </div>
                    <div
                      className={`text-right text-xs font-extrabold tabular-nums shrink-0 ${
                        isSelected ? 'text-amber-200' : 'text-orange-700'
                      }`}
                    >
                      {uSum.score} pts
                      <div
                        className={`text-[10px] font-bold ${
                          isSelected ? 'text-orange-100' : 'text-slate-500'
                        }`}
                      >
                        {uSum.done}/{uSum.total} done
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {showCheckIn && (
          <section className="rounded-2xl border-2 border-orange-400 bg-orange-50/70 p-5 sm:p-6 shadow-sm">
            <div className="mb-4">
              <h2 className="text-xl font-extrabold text-orange-800">
                Student Check-In — {CENTER_INFO.courseTitle} ({activeUnit.title})
              </h2>
              <p className="text-sm font-medium text-slate-700">
                Enter your Name and Class to record your scores, Polaroid photos, and download your
                S.K.G Achievement Report Card.
              </p>
            </div>

            <form
              onSubmit={handleStudentSubmit}
              className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end"
            >
              <div className="sm:col-span-5">
                <label
                  htmlFor="student-name"
                  className="block text-xs font-extrabold text-slate-700 mb-1.5"
                >
                  Student Name
                </label>
                <input
                  id="student-name"
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="e.g. Nguyen Minh Anh"
                  className="w-full px-4 py-3 rounded-xl border-2 border-orange-200 bg-white text-base font-semibold text-slate-900 focus:border-orange-600 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="student-class"
                  className="block text-xs font-extrabold text-slate-700 mb-1.5"
                >
                  Class
                </label>
                <input
                  id="student-class"
                  type="text"
                  required
                  value={classInput}
                  onChange={(e) => setClassInput(e.target.value)}
                  placeholder="e.g. Ollie 3A"
                  className="w-full px-4 py-3 rounded-xl border-2 border-orange-200 bg-white text-base font-semibold text-slate-900 focus:border-orange-600 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="w-full px-5 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-base font-extrabold shadow-sm transition-colors whitespace-nowrap"
                >
                  Start Learning
                </button>
              </div>
            </form>
          </section>
        )}

        {/* 3 Main Topic Switcher Buttons */}
        <nav aria-label="Main Learning Topics" className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => handleTopicSwitch('vocab')}
            className={`rounded-2xl border-2 p-5 text-left transition-colors ${
              activeTopic === 'vocab'
                ? 'border-orange-600 bg-orange-600 text-white shadow-md'
                : 'border-orange-200 bg-white text-slate-900 hover:border-orange-400 hover:bg-orange-50/50'
            }`}
          >
            <div className="text-xs font-bold opacity-85">TOPIC 1 · LET&apos;S LEARN</div>
            <div className="text-xl sm:text-2xl font-extrabold mt-1">VOCABULARY</div>
            <div
              className={`text-sm font-medium mt-1 ${
                activeTopic === 'vocab' ? 'text-orange-100' : 'text-slate-600'
              }`}
            >
              {activeUnit.vocabItems.length} Flip Cards, Lesson Video &amp; Auto-Read All
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleTopicSwitch('practice')}
            className={`rounded-2xl border-2 p-5 text-left transition-colors ${
              activeTopic === 'practice'
                ? 'border-orange-600 bg-orange-600 text-white shadow-md'
                : 'border-orange-200 bg-white text-slate-900 hover:border-orange-400 hover:bg-orange-50/50'
            }`}
          >
            <div className="text-xs font-bold opacity-85">TOPIC 2 · LET&apos;S PRACTICE</div>
            <div className="text-xl sm:text-2xl font-extrabold mt-1">4 INTERACTIVE GAMES</div>
            <div
              className={`text-sm font-medium mt-1 ${
                activeTopic === 'practice' ? 'text-orange-100' : 'text-slate-600'
              }`}
            >
              Flashlight, Bubble Pop, Magic Camera &amp; Sound Memory
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleTopicSwitch('songs_story')}
            className={`rounded-2xl border-2 p-5 text-left transition-colors ${
              activeTopic === 'songs_story'
                ? 'border-sky-600 bg-sky-600 text-white shadow-md'
                : 'border-sky-200 bg-white text-slate-900 hover:border-sky-400 hover:bg-sky-50/50'
            }`}
          >
            <div className="text-xs font-bold opacity-85">TOPIC 3 · 2 STUDIO ROOMS</div>
            <div className="text-xl sm:text-2xl font-extrabold mt-1">SONGS &amp; STORY</div>
            <div
              className={`text-sm font-medium mt-1 ${
                activeTopic === 'songs_story' ? 'text-sky-100' : 'text-slate-600'
              }`}
            >
              Sing-Along Studio &amp; Story Retelling Room
            </div>
          </button>
        </nav>

        {activeTopic === 'vocab' && (
          <VocabularySection
            key={activeUnit.id}
            unit={activeUnit}
            onRecordEvent={handleRecordEvent}
            onGoToPractice={() => handleTopicSwitch('practice')}
          />
        )}

        {activeTopic === 'practice' && (
          <PracticeGames
            key={activeUnit.id}
            unit={activeUnit}
            onRecordEvent={handleRecordEvent}
            onTriggerStreak={handleTriggerStreak}
            onOpenReport={() => setReportOpen(true)}
            capturedShots={activePolaroids}
            onCapturePolaroid={handleCapturePolaroid}
          />
        )}

        {activeTopic === 'songs_story' && (
          <SongsStorySection
            key={activeUnit.id}
            unit={activeUnit}
            onRecordEvent={handleRecordEvent}
            onTriggerStreak={handleTriggerStreak}
            onOpenReport={() => setReportOpen(true)}
          />
        )}
      </main>

      <footer className="border-t border-orange-200 bg-orange-50/60 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-24 sm:pb-6 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-slate-600">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              {CENTER_INFO.name} · {CENTER_INFO.address} · Hotline: {CENTER_INFO.hotline}
            </span>
            <a
              href={CENTER_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#1877F2]/10 hover:bg-[#1877F2]/20 border border-[#1877F2]/25 text-xs font-extrabold text-[#1558B0] transition-colors"
            >
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-3.5 h-3.5 rounded bg-[#1877F2] text-white font-black text-[10px] leading-none"
              >
                f
              </span>
              <span>Facebook Page ↗</span>
            </a>
          </div>
          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="font-extrabold text-orange-700 hover:text-orange-800 underline underline-offset-2"
          >
            Download {activeUnit.shortName} Score &amp; Certificate (PNG / PDF)
          </button>
        </div>
      </footer>

      <ReportModal
        key={activeUnit.id}
        unit={activeUnit}
        isOpen={reportOpen}
        onClose={() => setReportOpen(false)}
        student={activeStudent}
        progress={activeProgress}
        bestStreak={activeBestStreak}
        capturedShots={activePolaroids}
        onResetProgress={handleResetProgress}
      />

      <TeacherChatWidget
        activeUnit={activeUnit}
        activeTopic={activeTopic}
        studentName={activeStudent.name}
      />
    </div>
  );
}
