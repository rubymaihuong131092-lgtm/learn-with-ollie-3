import React, {useEffect, useMemo, useRef, useState} from 'react';
import type {
  FeedbackState,
  RecordEventPayload,
  SongData,
  SongQuizItem,
  StoryScene,
  UnitConfig,
} from '../types/ollie';
import {
  announceMistake,
  announcePraise,
  nextPraiseText,
  playKaraokeBeat,
  playVictoryFanfare,
  speakEnglish,
  stopSpeaking,
} from '../utils/audio';
import {FeedbackBanner} from './FeedbackBanner';
import {OllieMascot, SpeakerIcon} from './SvgAssets';

interface SongsStorySectionProps {
  unit: UnitConfig;
  onRecordEvent: (payload: RecordEventPayload) => void;
  onTriggerStreak: (isFast: boolean) => void;
  onOpenReport: () => void;
}

type StudioRoom = 'sing' | 'story';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const SongsStorySection: React.FC<SongsStorySectionProps> = ({
  unit,
  onRecordEvent,
  onTriggerStreak,
  onOpenReport,
}) => {
  const [room, setRoom] = useState<StudioRoom>('sing');
  const [activeSongId, setActiveSongId] = useState<'song1' | 'song2'>('song1');
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const [karaokePlaying, setKaraokePlaying] = useState(false);
  const [activeVerseIdx, setActiveVerseIdx] = useState<number | null>(null);
  const karaokeAbortRef = useRef(false);

  const activeSong: SongData =
    unit.songs.find((s) => s.id === activeSongId) || unit.songs[0];

  useEffect(() => {
    return () => {
      karaokeAbortRef.current = true;
      stopSpeaking();
    };
  }, []);

  const songQuizItems: SongQuizItem[] = useMemo(
    () => unit.songQuizBySong[activeSongId] || unit.songQuizBySong.song1,
    [unit, activeSongId],
  );

  const [songOrder, setSongOrder] = useState<SongQuizItem[]>(() => shuffle(songQuizItems));
  const [songRound, setSongRound] = useState(0);
  const songStartTime = useRef(Date.now());

  useEffect(() => {
    setSongOrder(shuffle(songQuizItems));
    setSongRound(0);
  }, [songQuizItems]);

  const songTarget = songOrder[songRound] || songQuizItems[0];
  const songDone = songOrder.length > 0 && songRound >= songOrder.length;

  const startKaraokeAuto = async () => {
    if (karaokePlaying) {
      karaokeAbortRef.current = true;
      stopSpeaking();
      setKaraokePlaying(false);
      setActiveVerseIdx(null);
      return;
    }
    karaokeAbortRef.current = false;
    setKaraokePlaying(true);

    for (let i = 0; i < activeSong.verses.length; i++) {
      if (karaokeAbortRef.current) break;
      setActiveVerseIdx(i);
      playKaraokeBeat(i, activeSong.id);
      await speakEnglish(activeSong.verses[i].lines.join(' '), {rate: 0.9});
      if (karaokeAbortRef.current) break;
      await new Promise((r) => window.setTimeout(r, 320));
    }

    if (!karaokeAbortRef.current) {
      onRecordEvent({
        module: activeSong.id === 'song1' ? 'song1Practice' : 'song2Practice',
        correct: true,
        pointsDelta: 10,
        markDone: true,
      });
    }
    setKaraokePlaying(false);
    setActiveVerseIdx(null);
  };

  const handleSongQuizTap = (choice: SongQuizItem) => {
    if (songDone) return;
    const vocabMatch =
      unit.vocabItems.find((v) => v.word === choice.vocabWord) || unit.vocabItems[0];
    const moduleKey = activeSongId === 'song1' ? 'song1Practice' : 'song2Practice';

    if (choice.id === songTarget.id) {
      const elapsed = (Date.now() - songStartTime.current) / 1000;
      const isFast = elapsed < 5;
      const points = isFast ? 15 : 10;
      const praise = nextPraiseText();
      announcePraise(praise);
      onTriggerStreak(isFast);
      onRecordEvent({
        module: moduleKey,
        correct: true,
        pointsDelta: points,
        fastStreak: isFast,
        markDone: songRound + 1 >= songOrder.length,
      });
      setFeedback({
        type: 'correct',
        title: praise,
        pointsText: isFast ? `+${points} pts (Speed Streak <5s!)` : `+${points} pts`,
        customNote: `You matched "${choice.label}" in ${elapsed.toFixed(1)}s!`,
        item: vocabMatch,
      });
      const next = songRound + 1;
      setSongRound(next);
      songStartTime.current = Date.now();
      if (next >= songOrder.length) {
        playVictoryFanfare();
      } else {
        window.setTimeout(() => {
          void speakEnglish(songOrder[next].prompt, {rate: 0.9});
        }, 700);
      }
    } else {
      announceMistake();
      onTriggerStreak(false);
      onRecordEvent({module: moduleKey, correct: false, pointsDelta: 0});
      setFeedback({
        type: 'wrong',
        title: 'Ooops! Try again!',
        pointsText: '0 pts · Listen to the song clue again',
        customNote: `That was "${choice.label}". Listen carefully for the clue!`,
        item: vocabMatch,
      });
    }
  };

  // Room 2 Story Game: Timeline Builder & Action Match
  const [placedCount, setPlacedCount] = useState(0);
  const [shuffledScenes, setShuffledScenes] = useState<StoryScene[]>(() =>
    shuffle(unit.storyScenes),
  );
  const storyStartTime = useRef(Date.now());
  const storyDone = placedCount >= unit.storyScenes.length;
  const currentStoryTarget = unit.storyScenes[placedCount];

  const handleStoryTileClick = (scene: StoryScene) => {
    if (storyDone || scene.id <= placedCount) return;
    const vocabMatch =
      unit.vocabItems.find((v) => v.word === scene.targetWord) || unit.vocabItems[0];

    if (scene.id === currentStoryTarget.id) {
      const elapsed = (Date.now() - storyStartTime.current) / 1000;
      const isFast = elapsed < 5;
      const points = isFast ? 15 : 10;
      const praise = nextPraiseText();
      announcePraise(praise);
      onTriggerStreak(isFast);
      onRecordEvent({
        module: 'storyRetelling',
        correct: true,
        pointsDelta: points,
        fastStreak: isFast,
        markDone: placedCount + 1 >= unit.storyScenes.length,
      });
      setFeedback({
        type: 'correct',
        title: praise,
        pointsText: isFast ? `+${points} pts (Speed Streak <5s!)` : `+${points} pts`,
        customNote: `Scene #${scene.id} placed: "${scene.lines.join(' ')}"`,
        item: vocabMatch,
      });
      const nextPlaced = placedCount + 1;
      setPlacedCount(nextPlaced);
      storyStartTime.current = Date.now();
      if (nextPlaced >= unit.storyScenes.length) {
        playVictoryFanfare();
      } else {
        window.setTimeout(() => {
          void speakEnglish(unit.storyScenes[nextPlaced].lines.join(' '), {rate: 0.9});
        }, 700);
      }
    } else {
      announceMistake();
      onTriggerStreak(false);
      onRecordEvent({module: 'storyRetelling', correct: false, pointsDelta: 0});
      setFeedback({
        type: 'wrong',
        title: 'Ooops! Try again!',
        pointsText: `0 pts · Put the story scenes in order 1 → ${unit.storyScenes.length}`,
        customNote: `That is "${scene.actionTag}". We need Scene #${currentStoryTarget.id}: "${currentStoryTarget.actionTag}"!`,
        item: vocabMatch,
      });
    }
  };

  const restartStoryGame = () => {
    setFeedback(null);
    setPlacedCount(0);
    setShuffledScenes(shuffle(unit.storyScenes));
    storyStartTime.current = Date.now();
    void speakEnglish(unit.storyScenes[0].lines.join(' '), {rate: 0.9});
  };

  const switchRoom = (nextRoom: StudioRoom) => {
    karaokeAbortRef.current = true;
    stopSpeaking();
    setKaraokePlaying(false);
    setActiveVerseIdx(null);
    setFeedback(null);
    setRoom(nextRoom);
  };

  return (
    <section className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => switchRoom('sing')}
          className={`rounded-2xl border-2 p-5 text-left transition-colors ${
            room === 'sing'
              ? 'border-orange-500 bg-gradient-to-r from-orange-500 to-amber-400 text-slate-950 shadow-md'
              : 'border-orange-200 bg-white text-slate-900 hover:bg-orange-50'
          }`}
        >
          <div className="text-xl font-extrabold">🎤 Room 1: Sing-Along Studio</div>
          <div className="text-sm font-bold opacity-90 mt-1">
            Làm Ca Sĩ Nhí · 2 Songs + Karaoke + Action Match Game
          </div>
        </button>

        <button
          type="button"
          onClick={() => switchRoom('story')}
          className={`rounded-2xl border-2 p-5 text-left transition-colors ${
            room === 'story'
              ? 'border-sky-600 bg-gradient-to-r from-sky-500 to-lime-300 text-slate-950 shadow-md'
              : 'border-sky-200 bg-white text-slate-900 hover:bg-sky-50'
          }`}
        >
          <div className="text-xl font-extrabold">📖 Room 2: Story Retelling Room</div>
          <div className="text-sm font-bold opacity-90 mt-1">
            Bé Tập Kể Chuyện · “{unit.storyTitle}” + Timeline Quest
          </div>
        </button>
      </div>

      {room === 'sing' && (
        <div className="rounded-3xl border-2 border-orange-300 bg-gradient-to-b from-amber-50 via-white to-sky-50 p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {unit.songs.map((song, idx) => {
                const selected = song.id === activeSongId;
                return (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => {
                      karaokeAbortRef.current = true;
                      stopSpeaking();
                      setKaraokePlaying(false);
                      setActiveVerseIdx(null);
                      setActiveSongId(song.id);
                      setFeedback(null);
                    }}
                    className={`px-5 py-3 rounded-2xl border-2 text-sm sm:text-base font-extrabold transition-colors ${
                      selected
                        ? 'border-sky-600 bg-sky-600 text-white shadow-sm'
                        : 'border-sky-200 bg-white text-slate-900 hover:bg-sky-50'
                    }`}
                  >
                    🎵 Song {idx + 1}: {song.title}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void startKaraokeAuto()}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-extrabold transition-colors ${
                  karaokePlaying
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-lime-400 hover:bg-lime-500 text-slate-950 border-2 border-lime-600'
                }`}
              >
                <SpeakerIcon className="w-4 h-4" />
                <span>{karaokePlaying ? 'Stop Karaoke' : 'Karaoke Auto-Sing'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="aspect-video w-full rounded-2xl overflow-hidden border-2 border-orange-300 bg-slate-950 shadow-sm">
                <iframe
                  src={`https://www.youtube.com/embed/${activeSong.youtubeId}?rel=0`}
                  title={activeSong.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="rounded-2xl bg-white border border-orange-200 p-4 flex items-center gap-4">
                <OllieMascot mood={karaokePlaying ? 'singing' : 'happy'} className="w-16 h-16 shrink-0" />
                <div>
                  <h3 className="text-lg font-extrabold text-orange-800">{activeSong.title}</h3>
                  <p className="text-xs font-semibold text-slate-600">{activeSong.subtitle}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeSong.verses.map((verse, idx) => {
                const isLit = activeVerseIdx === idx;
                return (
                  <div
                    key={verse.id}
                    className={`rounded-2xl border-2 p-4 space-y-2 transition-all ${
                      isLit
                        ? 'border-orange-500 bg-lime-100 shadow-md scale-[1.01]'
                        : 'border-sky-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-sky-900">
                        {verse.emoji} {verse.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          playKaraokeBeat(idx, activeSong.id);
                          void speakEnglish(verse.lines.join(' '), {rate: 0.9});
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-extrabold"
                      >
                        <SpeakerIcon className="w-3.5 h-3.5" />
                        <span>Hear</span>
                      </button>
                    </div>
                    <div className="text-sm font-semibold text-slate-800 leading-relaxed">
                      {verse.lines.map((line, lineIdx) => (
                        <p key={lineIdx}>{line}</p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border-2 border-sky-300 bg-sky-50/80 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-lg sm:text-xl font-extrabold text-sky-900">
                  🎮 Song Game: Karaoke Action &amp; Verse Match
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-slate-700">
                  Listen to the song clue and tap the matching action card!
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={songDone}
                  onClick={() => {
                    songStartTime.current = Date.now();
                    void speakEnglish(songTarget.prompt, {rate: 0.9});
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white text-sm font-extrabold"
                >
                  <SpeakerIcon className="w-4 h-4" />
                  <span>Sing Clue</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSongOrder(shuffle(songQuizItems));
                    setSongRound(0);
                    setFeedback(null);
                    songStartTime.current = Date.now();
                  }}
                  className="px-4 py-2.5 rounded-xl border-2 border-sky-300 bg-white hover:bg-sky-100 text-sky-900 text-sm font-extrabold"
                >
                  Restart Game
                </button>
              </div>
            </div>

            {songDone ? (
              <div className="rounded-2xl bg-white border-2 border-emerald-400 p-5 text-center space-y-3">
                <div className="text-4xl">🎤 🌟 🏆</div>
                <h5 className="text-xl font-extrabold text-emerald-800">
                  Superstar Singer! Song Challenge Complete!
                </h5>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSongOrder(shuffle(songQuizItems));
                      setSongRound(0);
                      setFeedback(null);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold"
                  >
                    Play Again
                  </button>
                  <button
                    type="button"
                    onClick={onOpenReport}
                    className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold"
                  >
                    View Report Card
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm font-extrabold">
                  <span className="text-slate-800">
                    Clue: <span className="text-orange-700">“{songTarget.prompt}”</span>
                  </span>
                  <span className="tabular-nums text-sky-900">
                    {songRound + 1} / {songOrder.length}
                  </span>
                </div>
                <div
                  className={`grid grid-cols-2 ${
                    songQuizItems.length === 4
                      ? 'sm:grid-cols-4'
                      : songQuizItems.length === 6
                        ? 'sm:grid-cols-3 lg:grid-cols-6'
                        : 'sm:grid-cols-5'
                  } gap-3`}
                >
                  {songQuizItems.map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => handleSongQuizTap(choice)}
                      className="rounded-2xl border-2 border-sky-200 bg-white hover:border-orange-500 hover:bg-lime-100 p-4 text-center space-y-1.5 transition-all"
                    >
                      <div className="text-4xl">{choice.emoji}</div>
                      <div className="text-sm font-extrabold text-slate-900">{choice.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {room === 'story' && (
        <div className="rounded-3xl border-2 border-sky-300 bg-gradient-to-b from-sky-50 via-white to-lime-50 p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-video w-full rounded-2xl overflow-hidden border-2 border-sky-300 bg-slate-950 shadow-sm">
                <iframe
                  src={`https://www.youtube.com/embed/${unit.storyYoutubeId}?rel=0`}
                  title={unit.storyTitle}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-sky-900">
                📖 Story: “{unit.storyTitle}”
              </h3>
              <p className="text-sm sm:text-base font-medium text-slate-700">
                Tap <strong>Speak</strong> on any timeline card to hear the story sentence, or tap{' '}
                <strong>Read Full Story</strong> to listen and retell along!
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const full = unit.storyScenes.map((s) => s.lines.join(' ')).join(' ');
                    void speakEnglish(full, {rate: 0.88});
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-extrabold"
                >
                  <SpeakerIcon className="w-4 h-4" />
                  <span>Read Full Story</span>
                </button>
              </div>
            </div>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              unit.storyScenes.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-4`}
          >
            {unit.storyScenes.map((scene) => (
              <div
                key={scene.id}
                className="rounded-2xl border-2 border-sky-200 bg-white p-4 flex flex-col justify-between space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-sky-900">{scene.title}</span>
                  <button
                    type="button"
                    onClick={() => void speakEnglish(scene.lines.join(' '), {rate: 0.9})}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-extrabold"
                  >
                    <SpeakerIcon className="w-3.5 h-3.5" />
                    <span>Speak</span>
                  </button>
                </div>

                <div className="rounded-xl bg-amber-50 border border-amber-200 py-4 text-center text-4xl">
                  {scene.emojiScene}
                </div>

                <div className="text-sm font-bold text-slate-800 leading-relaxed">
                  {scene.lines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border-2 border-orange-300 bg-orange-50/75 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-lg sm:text-xl font-extrabold text-orange-800">
                  🎮 Story Game: Timeline Quest (Build Scenes 1 → {unit.storyScenes.length})
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-slate-700">
                  Listen to the story clue and place the scenes in chronological order!
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={storyDone}
                  onClick={() => {
                    storyStartTime.current = Date.now();
                    void speakEnglish(currentStoryTarget.lines.join(' '), {rate: 0.9});
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white text-sm font-extrabold"
                >
                  <SpeakerIcon className="w-4 h-4" />
                  <span>Hear Story Clue</span>
                </button>
                <button
                  type="button"
                  onClick={restartStoryGame}
                  className="px-4 py-2.5 rounded-xl border-2 border-orange-300 bg-white hover:bg-orange-100 text-orange-800 text-sm font-extrabold"
                >
                  Restart Story Game
                </button>
              </div>
            </div>

            {storyDone ? (
              <div className="rounded-2xl bg-white border-2 border-emerald-400 p-5 text-center space-y-3">
                <div className="text-4xl">🌟 🎉 📚 🏆</div>
                <h5 className="text-xl font-extrabold text-emerald-800">
                  Hurray! Story “{unit.storyTitle}” Retold in Perfect Order!
                </h5>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={restartStoryGame}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold"
                  >
                    Play Again
                  </button>
                  <button
                    type="button"
                    onClick={onOpenReport}
                    className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold"
                  >
                    View Report Card
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm font-extrabold">
                  <span className="text-slate-800">
                    Next Scene #{currentStoryTarget.id}:{' '}
                    <span className="text-orange-700">
                      “{currentStoryTarget.lines.join(' ')}”
                    </span>
                  </span>
                  <span className="tabular-nums text-orange-700">
                    Placed {placedCount} / {unit.storyScenes.length}
                  </span>
                </div>

                <div
                  className={`grid grid-cols-2 ${
                    unit.storyScenes.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3 lg:grid-cols-6'
                  } gap-3`}
                >
                  {shuffledScenes.map((scene) => {
                    const isPlaced = scene.id <= placedCount;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        disabled={isPlaced}
                        onClick={() => handleStoryTileClick(scene)}
                        className={`rounded-2xl border-2 p-3 text-center space-y-1.5 transition-all ${
                          isPlaced
                            ? 'border-emerald-400 bg-emerald-50 opacity-75'
                            : 'border-orange-200 bg-white hover:border-orange-500 hover:scale-105'
                        }`}
                      >
                        <div className="text-3xl">{scene.emojiScene}</div>
                        <div className="text-xs font-extrabold text-slate-900">
                          {scene.actionTag}
                        </div>
                        <div className="text-[11px] font-bold text-emerald-700">
                          {isPlaced ? `Scene #${scene.id} Placed!` : 'Tap to place'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <FeedbackBanner feedback={feedback} />
    </section>
  );
};
