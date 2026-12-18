import React, {useEffect, useMemo, useRef, useState} from 'react';
import type {
  FeedbackState,
  GameTab,
  PolaroidShot,
  RecordEventPayload,
  UnitConfig,
  VocabItem,
} from '../types/ollie';
import {
  announceMistake,
  announcePraise,
  nextPraiseText,
  playBubblePop,
  playCameraShutter,
  playCardFlip,
  playVictoryFanfare,
  speakEnglish,
  stopSpeaking,
} from '../utils/audio';
import {FeedbackBanner} from './FeedbackBanner';
import {OllieMascot, SpeakerIcon, VocabIllustration} from './SvgAssets';

interface PracticeGamesProps {
  unit: UnitConfig;
  onRecordEvent: (payload: RecordEventPayload) => void;
  onTriggerStreak: (isFast: boolean) => void;
  onOpenReport: () => void;
  capturedShots: PolaroidShot[];
  onCapturePolaroid: (shot: PolaroidShot) => void;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const FLASHLIGHT_SLOTS = [
  {x: 17, y: 26},
  {x: 50, y: 24},
  {x: 83, y: 27},
  {x: 20, y: 72},
  {x: 52, y: 74},
  {x: 82, y: 70},
];

const BUBBLE_POSITIONS = [
  {x: 16, y: 24, delay: '0s'},
  {x: 49, y: 20, delay: '0.5s'},
  {x: 82, y: 26, delay: '1.1s'},
  {x: 22, y: 70, delay: '0.8s'},
  {x: 54, y: 74, delay: '1.5s'},
  {x: 80, y: 68, delay: '0.3s'},
];

interface MemoryCard {
  uid: string;
  item: VocabItem;
  matched: boolean;
}

export const PracticeGames: React.FC<PracticeGamesProps> = ({
  unit,
  onRecordEvent,
  onTriggerStreak,
  onOpenReport,
  capturedShots,
  onCapturePolaroid,
}) => {
  const [activeGame, setActiveGame] = useState<GameTab>('flashlight');
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  // ---------------- GAME 1: MAGIC FLASHLIGHT ----------------
  const [flashItems, setFlashItems] = useState<VocabItem[]>(() =>
    shuffle(unit.vocabItems).slice(0, 6),
  );
  const [flashQueue, setFlashQueue] = useState<VocabItem[]>([]);
  const [flashIdx, setFlashIdx] = useState(0);
  const [flashBeam, setFlashBeam] = useState({x: 50, y: 50});
  const [roomLit, setRoomLit] = useState(false);
  const [flashWrongId, setFlashWrongId] = useState<number | null>(null);
  const flashStageRef = useRef<HTMLDivElement | null>(null);
  const flashStartTime = useRef(Date.now());

  useEffect(() => {
    setFlashQueue(shuffle(flashItems));
    setFlashIdx(0);
    setRoomLit(false);
  }, [flashItems]);

  const flashTarget = flashQueue[flashIdx] || flashItems[0];
  const flashCompleted = flashQueue.length > 0 && flashIdx >= flashQueue.length;

  useEffect(() => {
    if (activeGame === 'flashlight' && !flashCompleted && flashTarget) {
      flashStartTime.current = Date.now();
      void speakEnglish(`Find the ${flashTarget.word}!`, {rate: 0.9});
    }
  }, [activeGame, flashIdx, flashCompleted, flashTarget]);

  const updateBeamPosition = (clientX: number, clientY: number) => {
    const rect = flashStageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setFlashBeam({x, y});
  };

  const handleFlashPick = (item: VocabItem) => {
    if (flashCompleted || roomLit) return;
    if (item.id === flashTarget.id) {
      const elapsedSec = (Date.now() - flashStartTime.current) / 1000;
      const isFast = elapsedSec < 5;
      const points = isFast ? 15 : 10;
      const praise = nextPraiseText();
      setRoomLit(true);
      announcePraise(praise);
      onTriggerStreak(isFast);
      onRecordEvent({
        module: 'game1Flashlight',
        correct: true,
        pointsDelta: points,
        fastStreak: isFast,
        markDone: flashIdx + 1 >= flashQueue.length,
      });
      setFeedback({
        type: 'correct',
        title: praise,
        pointsText: isFast ? `+${points} pts (Speed Streak <5s!)` : `+${points} pts`,
        customNote: `You lit up "${item.word}" in ${elapsedSec.toFixed(1)}s!`,
        item,
      });
      window.setTimeout(() => {
        setRoomLit(false);
        const nextIdx = flashIdx + 1;
        setFlashIdx(nextIdx);
        if (nextIdx >= flashQueue.length) {
          playVictoryFanfare();
        }
      }, 1150);
    } else {
      setFlashWrongId(item.id);
      announceMistake();
      onTriggerStreak(false);
      onRecordEvent({module: 'game1Flashlight', correct: false, pointsDelta: 0});
      setFeedback({
        type: 'wrong',
        title: 'Ooops! Try again!',
        pointsText: '0 pts · Look closely with your flashlight',
        customNote: `That was "${item.word}". Let's find "${flashTarget.word}"!`,
        item: flashTarget,
      });
      window.setTimeout(() => setFlashWrongId(null), 450);
    }
  };

  const restartFlashlight = () => {
    setFeedback(null);
    setFlashItems(shuffle(unit.vocabItems).slice(0, 6));
  };

  // ---------------- GAME 2: BUBBLE POP LISTENING ----------------
  const [bubblePool, setBubblePool] = useState<VocabItem[]>(() =>
    shuffle(unit.vocabItems).slice(0, 6),
  );
  const [bubbleQueue, setBubbleQueue] = useState<VocabItem[]>([]);
  const [bubbleIdx, setBubbleIdx] = useState(0);
  const [poppedIds, setPoppedIds] = useState<Record<number, boolean>>({});
  const [bubbleWrongId, setBubbleWrongId] = useState<number | null>(null);
  const bubbleStartTime = useRef(Date.now());

  useEffect(() => {
    setBubbleQueue(shuffle(bubblePool));
    setBubbleIdx(0);
    setPoppedIds({});
  }, [bubblePool]);

  const bubbleTarget = bubbleQueue[bubbleIdx] || bubblePool[0];
  const bubbleCompleted = bubbleQueue.length > 0 && bubbleIdx >= bubbleQueue.length;

  useEffect(() => {
    if (activeGame === 'bubbles' && !bubbleCompleted && bubbleTarget) {
      bubbleStartTime.current = Date.now();
      void speakEnglish(`Pop the ${bubbleTarget.word} bubble!`, {rate: 0.9});
    }
  }, [activeGame, bubbleIdx, bubbleCompleted, bubbleTarget]);

  const handleBubbleTap = (item: VocabItem) => {
    if (bubbleCompleted || poppedIds[item.id]) return;
    if (item.id === bubbleTarget.id) {
      const elapsedSec = (Date.now() - bubbleStartTime.current) / 1000;
      const isFast = elapsedSec < 5;
      const points = isFast ? 15 : 10;
      const praise = nextPraiseText();
      playBubblePop();
      setPoppedIds((prev) => ({...prev, [item.id]: true}));
      announcePraise(praise);
      onTriggerStreak(isFast);
      onRecordEvent({
        module: 'game2Bubbles',
        correct: true,
        pointsDelta: points,
        fastStreak: isFast,
        markDone: bubbleIdx + 1 >= bubbleQueue.length,
      });
      setFeedback({
        type: 'correct',
        title: praise,
        pointsText: isFast ? `+${points} pts (Speed Streak <5s!)` : `+${points} pts`,
        customNote: `Pop! You found the "${item.word}" bubble in ${elapsedSec.toFixed(1)}s!`,
        item,
      });
      window.setTimeout(() => {
        const nextIdx = bubbleIdx + 1;
        setBubbleIdx(nextIdx);
        if (nextIdx >= bubbleQueue.length) {
          playVictoryFanfare();
        }
      }, 650);
    } else {
      setBubbleWrongId(item.id);
      announceMistake();
      onTriggerStreak(false);
      onRecordEvent({module: 'game2Bubbles', correct: false, pointsDelta: 0});
      setFeedback({
        type: 'wrong',
        title: 'Ooops! Try again!',
        pointsText: '0 pts · Listen to Ollie carefully',
        customNote: `That bubble is "${item.word}". Ollie wants "${bubbleTarget.word}"!`,
        item: bubbleTarget,
      });
      window.setTimeout(() => setBubbleWrongId(null), 450);
    }
  };

  const restartBubbles = () => {
    setFeedback(null);
    setBubblePool(shuffle(unit.vocabItems).slice(0, 6));
  };

  // ---------------- GAME 3: MAGIC CAMERA ----------------
  const [cameraTargets, setCameraTargets] = useState<VocabItem[]>(() =>
    shuffle(unit.vocabItems).slice(0, 5),
  );
  const [cameraIdx, setCameraIdx] = useState(0);
  const [paradeItems, setParadeItems] = useState<VocabItem[]>([]);
  const [trackOffset, setTrackOffset] = useState(0);
  const [cameraSpeed, setCameraSpeed] = useState(6.5);
  const cameraSpeedRef = useRef(cameraSpeed);
  const [flashing, setFlashing] = useState(false);
  const [cameraWrong, setCameraWrong] = useState(false);
  const cameraStartTime = useRef(Date.now());

  useEffect(() => {
    cameraSpeedRef.current = cameraSpeed;
  }, [cameraSpeed]);

  const currentCamTarget = cameraTargets[cameraIdx] || cameraTargets[0];
  const cameraCompleted = cameraIdx >= cameraTargets.length;

  useEffect(() => {
    if (!currentCamTarget || cameraCompleted) return;
    const distractors = shuffle(unit.vocabItems.filter((w) => w.id !== currentCamTarget.id)).slice(
      0,
      3,
    );
    setParadeItems(shuffle([currentCamTarget, ...distractors]));
    cameraStartTime.current = Date.now();
  }, [unit.vocabItems, currentCamTarget, cameraCompleted]);

  useEffect(() => {
    if (activeGame === 'camera' && !cameraCompleted && currentCamTarget) {
      void speakEnglish(`Take a photo of the ${currentCamTarget.word}!`, {rate: 0.9});
    }
  }, [activeGame, cameraIdx, cameraCompleted, currentCamTarget]);

  useEffect(() => {
    if (activeGame !== 'camera' || cameraCompleted) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      setTrackOffset((prev) => (prev + dt * cameraSpeedRef.current) % 140);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeGame, cameraCompleted]);

  const getParadeX = (idx: number) => {
    const raw = (idx * 35 + trackOffset) % 140;
    return raw - 20;
  };

  const handleSnapPhoto = () => {
    if (cameraCompleted || paradeItems.length === 0) return;
    let closestItem = paradeItems[0];
    let minDist = Infinity;
    paradeItems.forEach((item, idx) => {
      const dist = Math.abs(getParadeX(idx) - 50);
      if (dist < minDist) {
        minDist = dist;
        closestItem = item;
      }
    });

    if (closestItem.id === currentCamTarget.id && minDist <= 19) {
      const elapsedSec = (Date.now() - cameraStartTime.current) / 1000;
      const isFast = elapsedSec < 5;
      const points = isFast ? 15 : 10;
      const praise = nextPraiseText();
      playCameraShutter();
      setFlashing(true);
      window.setTimeout(() => setFlashing(false), 420);

      onCapturePolaroid({
        id: `${currentCamTarget.id}-${Date.now()}`,
        word: currentCamTarget.word,
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
        fastBonus: isFast,
      });
      announcePraise(praise);
      onTriggerStreak(isFast);
      onRecordEvent({
        module: 'game3Camera',
        correct: true,
        pointsDelta: points,
        fastStreak: isFast,
        markDone: cameraIdx + 1 >= cameraTargets.length,
      });
      setFeedback({
        type: 'correct',
        title: praise,
        pointsText: isFast ? `+${points} pts (Speed Streak <5s!)` : `+${points} pts`,
        customNote: `Click! Perfect Polaroid of "${currentCamTarget.word}" saved to your album!`,
        item: currentCamTarget,
      });

      const nextIdx = cameraIdx + 1;
      setCameraIdx(nextIdx);
      if (nextIdx >= cameraTargets.length) {
        playVictoryFanfare();
      }
    } else {
      setCameraWrong(true);
      announceMistake();
      onTriggerStreak(false);
      onRecordEvent({module: 'game3Camera', correct: false, pointsDelta: 0});
      setFeedback({
        type: 'wrong',
        title: 'Ooops! Try again!',
        pointsText: '0 pts · Wait for the target to reach Lens Center',
        customNote:
          minDist > 19
            ? `Nothing was centered inside the lens! Wait for "${currentCamTarget.word}".`
            : `You photographed "${closestItem.word}" instead of "${currentCamTarget.word}"!`,
        item: currentCamTarget,
      });
      window.setTimeout(() => setCameraWrong(false), 450);
    }
  };

  const restartCamera = () => {
    setFeedback(null);
    setCameraTargets(shuffle(unit.vocabItems).slice(0, 5));
    setCameraIdx(0);
  };

  // ---------------- GAME 4: SOUND MEMORY MATCH (8 cards = 4 pairs) ----------------
  const createMemoryDeck = (): MemoryCard[] => {
    const fourWords = shuffle(unit.vocabItems).slice(0, 4);
    const doubled = [...fourWords, ...fourWords].map((item, idx) => ({
      uid: `mem-${item.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      item,
      matched: false,
    }));
    return shuffle(doubled);
  };

  const [memoryCards, setMemoryCards] = useState<MemoryCard[]>(createMemoryDeck);
  const [openIndices, setOpenIndices] = useState<number[]>([]);
  const [lockBoard, setLockBoard] = useState(false);
  const pairStartTime = useRef(Date.now());

  const matchedPairsCount = useMemo(
    () => memoryCards.filter((c) => c.matched).length / 2,
    [memoryCards],
  );
  const memoryCompleted = memoryCards.length > 0 && matchedPairsCount === 4;

  const handleMemoryFlip = (idx: number) => {
    if (lockBoard || memoryCompleted) return;
    const card = memoryCards[idx];
    if (card.matched || openIndices.includes(idx)) return;

    playCardFlip();
    void speakEnglish(card.item.word, {rate: 0.88});

    if (openIndices.length === 0) {
      pairStartTime.current = Date.now();
      setOpenIndices([idx]);
      return;
    }

    const firstIdx = openIndices[0];
    const firstCard = memoryCards[firstIdx];
    const nextOpen = [firstIdx, idx];
    setOpenIndices(nextOpen);
    setLockBoard(true);

    if (firstCard.item.id === card.item.id) {
      const elapsedSec = (Date.now() - pairStartTime.current) / 1000;
      const isFast = elapsedSec < 5;
      const points = isFast ? 15 : 10;
      const praise = nextPraiseText();
      const willFinish = matchedPairsCount + 1 >= 4;

      window.setTimeout(() => {
        setMemoryCards((prev) =>
          prev.map((c, i) => (i === firstIdx || i === idx ? {...c, matched: true} : c)),
        );
        setOpenIndices([]);
        setLockBoard(false);
        announcePraise(praise);
        onTriggerStreak(isFast);
        onRecordEvent({
          module: 'game4Memory',
          correct: true,
          pointsDelta: points,
          fastStreak: isFast,
          markDone: willFinish,
        });
        setFeedback({
          type: 'correct',
          title: praise,
          pointsText: isFast ? `+${points} pts (Speed Streak <5s!)` : `+${points} pts`,
          customNote: `Matched pair "${card.item.word}"!`,
          item: card.item,
        });
        if (willFinish) {
          playVictoryFanfare();
        }
      }, 450);
    } else {
      window.setTimeout(() => {
        announceMistake();
        onTriggerStreak(false);
        onRecordEvent({module: 'game4Memory', correct: false, pointsDelta: 0});
        setFeedback({
          type: 'wrong',
          title: 'Ooops! Try again!',
          pointsText: '0 pts · Remember the sounds and pictures',
          customNote: `"${firstCard.item.word}" and "${card.item.word}" do not match.`,
          item: card.item,
        });
        setOpenIndices([]);
        setLockBoard(false);
      }, 900);
    }
  };

  const restartMemory = () => {
    stopSpeaking();
    setFeedback(null);
    setOpenIndices([]);
    setLockBoard(false);
    setMemoryCards(createMemoryDeck());
  };

  const switchGame = (tab: GameTab) => {
    stopSpeaking();
    setFeedback(null);
    setActiveGame(tab);
  };

  return (
    <section className="space-y-5">
      {/* 4 Game Switcher Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {key: 'flashlight' as GameTab, title: 'Game 1: Magic Flashlight', sub: 'Night Room Search'},
          {key: 'bubbles' as GameTab, title: 'Game 2: Bubble Pop', sub: 'Listening & Popping'},
          {key: 'camera' as GameTab, title: 'Game 3: Magic Camera', sub: 'Snap Polaroid Photos'},
          {key: 'memory' as GameTab, title: 'Game 4: Sound Memory', sub: '8 Cards · 4 Audio Pairs'},
        ].map((g) => {
          const isSelected = activeGame === g.key;
          return (
            <button
              key={g.key}
              type="button"
              onClick={() => switchGame(g.key)}
              className={`rounded-2xl border-2 p-4 text-left transition-colors ${
                isSelected
                  ? 'border-orange-600 bg-orange-600 text-white shadow-sm'
                  : 'border-orange-200 bg-white text-slate-900 hover:border-orange-400 hover:bg-orange-50'
              }`}
            >
              <div className="text-base font-extrabold leading-tight">{g.title}</div>
              <div
                className={`text-xs font-semibold mt-1 ${
                  isSelected ? 'text-orange-100' : 'text-slate-600'
                }`}
              >
                {g.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* GAME 1: MAGIC FLASHLIGHT */}
      {activeGame === 'flashlight' && (
        <div className="rounded-2xl border-2 border-orange-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-extrabold text-orange-800">
                Game 1: Magic Flashlight — Đèn pin soi đêm
              </h3>
              <p className="text-sm font-medium text-slate-600">
                Move your finger or mouse to shine the flashlight, find the hidden picture, and tap
                to light up the classroom!
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={flashCompleted}
                onClick={() => void speakEnglish(`Find the ${flashTarget.word}!`, {rate: 0.9})}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white text-sm font-extrabold whitespace-nowrap"
              >
                <SpeakerIcon className="w-4 h-4" />
                <span>Hear Clue</span>
              </button>
              <button
                type="button"
                onClick={restartFlashlight}
                className="px-4 py-2.5 rounded-xl border-2 border-orange-300 bg-orange-50 hover:bg-orange-100 text-sm font-extrabold text-orange-800 whitespace-nowrap"
              >
                Restart
              </button>
            </div>
          </div>

          {flashCompleted ? (
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-6 text-center space-y-3">
              <h4 className="text-2xl font-extrabold text-orange-800">
                Bright Classroom Explorer! All {flashQueue.length} Items Found!
              </h4>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={restartFlashlight}
                  className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold"
                >
                  Play Again
                </button>
                <button
                  type="button"
                  onClick={onOpenReport}
                  className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold"
                >
                  View Report Card
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm font-extrabold">
                <span className="text-slate-800">
                  Mission:{' '}
                  <span className="text-orange-700">“Find the {flashTarget.word}!”</span>
                </span>
                <span className="tabular-nums text-orange-700">
                  Item {flashIdx + 1} / {flashQueue.length}
                </span>
              </div>

              <div
                ref={flashStageRef}
                onPointerMove={(e) => updateBeamPosition(e.clientX, e.clientY)}
                onPointerDown={(e) => updateBeamPosition(e.clientX, e.clientY)}
                className="relative w-full h-80 sm:h-96 rounded-2xl border-4 border-slate-800 overflow-hidden select-none touch-none bg-amber-50"
              >
                {/* Hidden Vocabulary Objects */}
                {flashItems.map((item, idx) => {
                  const pos = FLASHLIGHT_SLOTS[idx];
                  const isWrong = flashWrongId === item.id;
                  const isFound = roomLit && item.id === flashTarget.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleFlashPick(item)}
                      style={{left: `${pos.x}%`, top: `${pos.y}%`}}
                      aria-label={`Select ${item.word}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-24 sm:w-28 p-2 rounded-2xl border-2 bg-white shadow-sm transition-transform ${
                        isFound
                          ? 'border-emerald-500 scale-110 z-20'
                          : isWrong
                            ? 'border-red-500 animate-shake'
                            : 'border-orange-200 hover:scale-105'
                      }`}
                    >
                      <div className="w-full aspect-[4/3]">
                        <VocabIllustration word={item.word} />
                      </div>
                    </button>
                  );
                })}

                {/* Dark Night Classroom Overlay with Flashlight Beam */}
                <div
                  className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 ${
                    roomLit ? 'opacity-0' : 'opacity-100'
                  }`}
                  style={{
                    background: `radial-gradient(circle 118px at ${flashBeam.x}% ${flashBeam.y}%, rgba(255,255,255,0.03) 0%, rgba(15,23,42,0.55) 62%, rgba(2,6,23,0.96) 100%)`,
                  }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* GAME 2: BUBBLE POP LISTENING */}
      {activeGame === 'bubbles' && (
        <div className="rounded-2xl border-2 border-orange-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-extrabold text-orange-800">
                Game 2: Bubble Pop Listening — Bóng xà phòng nghe gọi tên
              </h3>
              <p className="text-sm font-medium text-slate-600">
                Listen to Ollie call out the word and pop the matching floating soap bubble!
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={bubbleCompleted}
                onClick={() =>
                  void speakEnglish(`Pop the ${bubbleTarget.word} bubble!`, {rate: 0.9})
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white text-sm font-extrabold whitespace-nowrap"
              >
                <SpeakerIcon className="w-4 h-4" />
                <span>Hear Ollie</span>
              </button>
              <button
                type="button"
                onClick={restartBubbles}
                className="px-4 py-2.5 rounded-xl border-2 border-orange-300 bg-orange-50 hover:bg-orange-100 text-sm font-extrabold text-orange-800 whitespace-nowrap"
              >
                Restart
              </button>
            </div>
          </div>

          {bubbleCompleted ? (
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-6 text-center space-y-3">
              <h4 className="text-2xl font-extrabold text-sky-900">
                Bubble Champion! All {bubbleQueue.length} Bubbles Popped!
              </h4>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={restartBubbles}
                  className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold"
                >
                  Play Again
                </button>
                <button
                  type="button"
                  onClick={onOpenReport}
                  className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold"
                >
                  View Report Card
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold">
                <div className="flex items-center gap-3">
                  <OllieMascot mood="excited" className="w-12 h-12" />
                  <span className="text-slate-800">
                    Ollie says:{' '}
                    <span className="text-orange-700">
                      “Pop the {bubbleTarget.word} bubble!”
                    </span>
                  </span>
                </div>
                <span className="tabular-nums text-orange-700">
                  Bubble {bubbleIdx + 1} / {bubbleQueue.length}
                </span>
              </div>

              <div className="relative w-full h-80 sm:h-96 rounded-2xl border-2 border-sky-300 bg-gradient-to-b from-sky-100 via-sky-50 to-amber-50 overflow-hidden">
                {bubblePool.map((item, idx) => {
                  const pos = BUBBLE_POSITIONS[idx];
                  const isPopped = !!poppedIds[item.id];
                  const isWrong = bubbleWrongId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={isPopped}
                      onClick={() => handleBubbleTap(item)}
                      style={{
                        left: `${pos.x}%`,
                        top: `${pos.y}%`,
                        animationDelay: pos.delay,
                      }}
                      aria-label={`Pop bubble ${item.word}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 p-3 flex items-center justify-center transition-all ${
                        isPopped
                          ? 'scale-125 opacity-0 pointer-events-none'
                          : isWrong
                            ? 'border-red-500 bg-red-50 animate-shake'
                            : 'border-sky-300 bg-white/85 hover:border-orange-500 hover:scale-110 shadow-md animate-bubble'
                      }`}
                    >
                      <div className="w-full h-full rounded-full overflow-hidden">
                        <VocabIllustration word={item.word} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* GAME 3: MAGIC CAMERA */}
      {activeGame === 'camera' && (
        <div className="rounded-2xl border-2 border-orange-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-extrabold text-orange-800">
                Game 3: Magic Camera — Nhiếp ảnh gia nhí
              </h3>
              <p className="text-sm font-medium text-slate-600">
                Wait for the target picture to pass through the dashed orange Lens Center, then tap
                Snap Photo!
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={cameraCompleted}
                onClick={() =>
                  void speakEnglish(`Take a photo of the ${currentCamTarget.word}!`, {rate: 0.9})
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white text-sm font-extrabold whitespace-nowrap"
              >
                <SpeakerIcon className="w-4 h-4" />
                <span>Hear Target</span>
              </button>
              <button
                type="button"
                onClick={restartCamera}
                className="px-4 py-2.5 rounded-xl border-2 border-orange-300 bg-orange-50 hover:bg-orange-100 text-sm font-extrabold text-orange-800 whitespace-nowrap"
              >
                Restart
              </button>
            </div>
          </div>

          {cameraCompleted ? (
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-6 text-center space-y-3">
              <h4 className="text-2xl font-extrabold text-orange-800">
                Amazing Photographer! {cameraTargets.length} Polaroids Saved!
              </h4>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={restartCamera}
                  className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold"
                >
                  Play Again
                </button>
                <button
                  type="button"
                  onClick={onOpenReport}
                  className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold"
                >
                  View Report Card
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold">
                <span className="text-slate-800">
                  Photo Mission:{' '}
                  <span className="text-orange-700">
                    “Take a photo of the {currentCamTarget.word}!”
                  </span>
                </span>
                <span className="tabular-nums text-orange-700">
                  Photo {cameraIdx + 1} / {cameraTargets.length}
                </span>
              </div>

              {/* Speed Control Slider (Slow Default + Adjustable Faster/Slower) */}
              <div className="rounded-xl border border-orange-200 bg-orange-50/70 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-extrabold text-orange-900">
                  <label htmlFor="magic-camera-speed">Speed:</label>
                  <span className="px-2 py-0.5 rounded bg-white border border-orange-200 text-orange-700 tabular-nums">
                    {cameraSpeed <= 9 ? 'Slow' : cameraSpeed <= 16 ? 'Medium' : 'Fast'}
                  </span>
                </div>

                <div className="flex-1 min-w-[180px] flex items-center gap-2.5">
                  <span className="text-xs font-bold text-slate-600 shrink-0">Slow</span>
                  <input
                    id="magic-camera-speed"
                    type="range"
                    min={4}
                    max={26}
                    step={0.5}
                    value={cameraSpeed}
                    onChange={(e) => setCameraSpeed(Number(e.target.value))}
                    aria-label="Adjust Magic Camera speed"
                    className="w-full accent-orange-600 cursor-pointer"
                  />
                  <span className="text-xs font-bold text-slate-600 shrink-0">Fast</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {[
                    {label: 'Slow', val: 6.5},
                    {label: 'Normal', val: 13},
                    {label: 'Fast', val: 22},
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setCameraSpeed(preset.val)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition-colors ${
                        Math.abs(cameraSpeed - preset.val) < 1.5
                          ? 'bg-orange-600 text-white'
                          : 'bg-white border border-orange-200 text-orange-800 hover:bg-orange-100'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                onClick={handleSnapPhoto}
                className={`relative w-full h-56 sm:h-64 rounded-2xl border-4 border-slate-800 bg-sky-50 overflow-hidden select-none cursor-pointer ${
                  cameraWrong ? 'animate-shake border-red-500' : ''
                }`}
              >
                {paradeItems.map((item, idx) => (
                  <div
                    key={item.id}
                    style={{left: `${getParadeX(idx)}%`}}
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 sm:w-36 p-2 rounded-2xl bg-white border-2 border-orange-200 shadow-sm"
                  >
                    <div className="w-full aspect-[4/3]">
                      <VocabIllustration word={item.word} />
                    </div>
                  </div>
                ))}

                <div className="pointer-events-none absolute inset-y-4 left-1/2 -translate-x-1/2 w-40 sm:w-44 rounded-2xl border-4 border-dashed border-orange-600 bg-orange-500/5 flex items-end justify-center pb-1.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-orange-700 bg-white/90 px-2 py-0.5 rounded">
                    Lens Center
                  </span>
                </div>

                {flashing && (
                  <div className="pointer-events-none absolute inset-0 bg-white animate-flash z-20" />
                )}
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={handleSnapPhoto}
                  className="px-8 py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 active:scale-95 text-white text-lg font-extrabold shadow-md transition-transform"
                >
                  Snap Photo!
                </button>
              </div>
            </div>
          )}

          {capturedShots.length > 0 && (
            <div className="pt-3 border-t border-orange-100 space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                Captured Polaroid Album ({capturedShots.length})
              </p>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {capturedShots.map((shot) => (
                  <div
                    key={shot.id}
                    className="w-32 shrink-0 rounded-xl border-2 border-slate-200 bg-white p-2 pb-3 shadow-sm text-center"
                  >
                    <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-orange-50">
                      <VocabIllustration word={shot.word} />
                    </div>
                    <p className="text-sm font-extrabold text-slate-900 mt-1.5 truncate">
                      {shot.word}
                    </p>
                    <p className="text-[11px] font-semibold text-slate-500 tabular-nums">
                      {shot.fastBonus ? 'Fast · ' : ''}
                      {shot.timestamp}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* GAME 4: SOUND MEMORY MATCH */}
      {activeGame === 'memory' && (
        <div className="rounded-2xl border-2 border-orange-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-extrabold text-orange-800">
                Game 4: Sound Memory Match — Lật thẻ nghe âm thanh (8 thẻ · 4 cặp)
              </h3>
              <p className="text-sm font-medium text-slate-600">
                Tap a card to flip it open and hear the English word aloud. Match all 4 pairs!
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-extrabold text-orange-700 tabular-nums">
                Matched: {matchedPairsCount} / 4
              </span>
              <button
                type="button"
                onClick={restartMemory}
                className="px-4 py-2.5 rounded-xl border-2 border-orange-300 bg-orange-50 hover:bg-orange-100 text-sm font-extrabold text-orange-800 whitespace-nowrap"
              >
                New Deck
              </button>
            </div>
          </div>

          {memoryCompleted ? (
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-6 text-center space-y-3">
              <h4 className="text-2xl font-extrabold text-emerald-800">
                Super Memory! All 4 Audio Pairs Matched!
              </h4>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={restartMemory}
                  className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold"
                >
                  Play Again
                </button>
                <button
                  type="button"
                  onClick={onOpenReport}
                  className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold"
                >
                  View Report Card
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {memoryCards.map((card, idx) => {
                const isOpen = card.matched || openIndices.includes(idx);
                return (
                  <button
                    key={card.uid}
                    type="button"
                    disabled={card.matched || lockBoard}
                    onClick={() => handleMemoryFlip(idx)}
                    aria-label={isOpen ? card.item.word : `Memory card ${idx + 1}`}
                    className={`h-40 sm:h-44 rounded-2xl border-2 p-3 transition-all flex flex-col items-center justify-center ${
                      card.matched
                        ? 'border-emerald-500 bg-emerald-50'
                        : isOpen
                          ? 'border-orange-500 bg-white shadow-md'
                          : 'border-orange-300 bg-orange-600 hover:bg-orange-700 text-white'
                    }`}
                  >
                    {isOpen ? (
                      <>
                        <div className="w-full h-24 rounded-lg overflow-hidden">
                          <VocabIllustration word={card.item.word} />
                        </div>
                        <span className="text-base font-extrabold text-slate-900 mt-2">
                          {card.item.word}
                        </span>
                      </>
                    ) : (
                      <div className="text-center space-y-1">
                        <div className="text-2xl font-extrabold tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </div>
                        <div className="text-xs font-bold text-orange-100">Tap &amp; Listen</div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      <FeedbackBanner feedback={feedback} />
    </section>
  );
};
