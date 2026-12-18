import React, {useEffect, useRef, useState} from 'react';
import type {RecordEventPayload, UnitConfig, VocabItem} from '../types/ollie';
import {playCardFlip, playSuccessChime, speakEnglish, stopSpeaking} from '../utils/audio';
import {highlightKeyword} from './FeedbackBanner';
import {SpeakerIcon, VocabIllustration} from './SvgAssets';

interface VocabularySectionProps {
  unit: UnitConfig;
  onRecordEvent: (payload: RecordEventPayload) => void;
  onGoToPractice: () => void;
}

export const VocabularySection: React.FC<VocabularySectionProps> = ({
  unit,
  onRecordEvent,
  onGoToPractice,
}) => {
  const [flippedIds, setFlippedIds] = useState<Record<number, boolean>>({});
  const [autoReading, setAutoReading] = useState(false);
  const [activeReadId, setActiveReadId] = useState<number | null>(null);
  const [listenedIds, setListenedIds] = useState<Record<number, boolean>>({});
  const autoAbortRef = useRef(false);

  useEffect(() => {
    return () => {
      autoAbortRef.current = true;
      stopSpeaking();
    };
  }, []);

  const markWordPracticed = (id: number) => {
    if (listenedIds[id]) return;
    const nextCount = Object.keys(listenedIds).length + 1;
    setListenedIds((prev) => ({...prev, [id]: true}));
    onRecordEvent({
      module: 'vocabLearn',
      correct: true,
      pointsDelta: 5,
      markDone: nextCount >= 6,
    });
  };

  const handleToggleFlip = (item: VocabItem) => {
    playCardFlip();
    setFlippedIds((prev) => {
      const next = !prev[item.id];
      if (next) {
        void speakEnglish(item.example, {rate: 0.9});
      } else {
        void speakEnglish(item.word, {rate: 0.88});
      }
      return {...prev, [item.id]: next};
    });
    markWordPracticed(item.id);
  };

  const handleSpeakWord = (e: React.MouseEvent, item: VocabItem) => {
    e.stopPropagation();
    setActiveReadId(item.id);
    void speakEnglish(item.word, {rate: 0.85}).then(() => {
      setActiveReadId((cur) => (cur === item.id ? null : cur));
    });
    markWordPracticed(item.id);
  };

  const handleSpeakExample = (e: React.MouseEvent, item: VocabItem) => {
    e.stopPropagation();
    setActiveReadId(item.id);
    void speakEnglish(item.example, {rate: 0.9}).then(() => {
      setActiveReadId((cur) => (cur === item.id ? null : cur));
    });
    markWordPracticed(item.id);
  };

  const handleAutoReadAll = async () => {
    if (autoReading) {
      autoAbortRef.current = true;
      stopSpeaking();
      setAutoReading(false);
      setActiveReadId(null);
      return;
    }

    autoAbortRef.current = false;
    setAutoReading(true);

    for (const item of unit.vocabItems) {
      if (autoAbortRef.current) break;
      setActiveReadId(item.id);
      await speakEnglish(item.word, {rate: 0.84, cancelPrevious: true});
      if (autoAbortRef.current) break;
      await new Promise((res) => window.setTimeout(res, 380));
    }

    if (!autoAbortRef.current) {
      playSuccessChime();
      onRecordEvent({
        module: 'vocabLearn',
        correct: true,
        pointsDelta: 20,
        markDone: true,
      });
    }

    setAutoReading(false);
    setActiveReadId(null);
  };

  const practicedCount = Object.keys(listenedIds).length;

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border-2 border-orange-200 bg-white p-5 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-full max-w-[240px] aspect-[9/16] rounded-2xl overflow-hidden border-2 border-orange-300 bg-slate-950 shadow-sm">
              <iframe
                src={`https://www.youtube.com/embed/${unit.vocabVideoId}?rel=0`}
                title={`${unit.title} Vocabulary Video`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-orange-700">
                {unit.shortName} Vocabulary Studio · {unit.vocabItems.length} Words
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Let&apos;s Learn: {unit.title}
              </h2>
              <p className="text-sm sm:text-base font-medium text-slate-600 leading-relaxed">
                Watch the {unit.shortName} vocabulary video, then tap the speaker on each card to
                listen or tap the card to flip for Vietnamese meaning, English definition, and
                highlighted example sentences.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => void handleAutoReadAll()}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-extrabold transition-colors whitespace-nowrap ${
                  autoReading
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-orange-600 hover:bg-orange-700 text-white'
                }`}
              >
                <SpeakerIcon className="w-4 h-4" />
                <span>
                  {autoReading
                    ? 'Stop Auto-Read'
                    : `Auto-Read All (${unit.vocabItems.length} Words)`}
                </span>
              </button>

              <button
                type="button"
                onClick={onGoToPractice}
                className="px-5 py-3 rounded-xl border-2 border-orange-600 bg-orange-50 hover:bg-orange-100 text-orange-800 text-sm sm:text-base font-extrabold transition-colors whitespace-nowrap"
              >
                Go to 4 Practice Games →
              </button>

              <span className="text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
                Practiced: {practicedCount} / {unit.vocabItems.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {unit.vocabItems.map((item) => {
          const isFlipped = !!flippedIds[item.id];
          const isReading = activeReadId === item.id;
          const orderLabel = String(item.id).padStart(2, '0');

          return (
            <div key={item.id} className="perspective-1000 h-[310px]">
              <div
                role="button"
                tabIndex={0}
                onClick={() => handleToggleFlip(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleToggleFlip(item);
                  }
                }}
                aria-label={`Vocabulary card ${item.word}. Tap to flip`}
                className={`relative w-full h-full cursor-pointer transform-style-3d transition-transform duration-500 rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300 ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                <div
                  className={`absolute inset-0 backface-hidden rounded-2xl border-2 p-4 flex flex-col justify-between bg-white transition-colors ${
                    isReading
                      ? 'border-orange-600 bg-orange-50/70 shadow-md'
                      : 'border-orange-200 hover:border-orange-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
                    <span className="tabular-nums text-orange-700">
                      #{orderLabel} · {item.partOfSpeech}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleSpeakWord(e, item)}
                      aria-label={`Listen to ${item.word}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-extrabold transition-colors whitespace-nowrap"
                    >
                      <SpeakerIcon className="w-3.5 h-3.5" />
                      <span>Listen</span>
                    </button>
                  </div>

                  <div className="w-full h-36 rounded-xl overflow-hidden border border-orange-100 bg-orange-50/40 p-1">
                    <VocabIllustration word={item.word} />
                  </div>

                  <div className="text-center space-y-0.5">
                    <h3 className="text-2xl font-extrabold text-slate-900 leading-tight">
                      {item.word}
                    </h3>
                    <p className="text-sm font-semibold text-orange-700">{item.ipa}</p>
                    <p className="text-[11px] font-medium text-slate-500">
                      Tap card to flip for meaning &amp; example
                    </p>
                  </div>
                </div>

                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border-2 border-orange-500 bg-orange-50 p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 border-b border-orange-200 pb-2">
                    <div>
                      <span className="text-lg font-extrabold text-orange-800">{item.word}</span>
                      <span className="ml-2 text-xs font-semibold text-slate-600">{item.ipa}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleSpeakExample(e, item)}
                      aria-label={`Listen to example for ${item.word}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-extrabold transition-colors whitespace-nowrap"
                    >
                      <SpeakerIcon className="w-3.5 h-3.5" />
                      <span>Sentence</span>
                    </button>
                  </div>

                  <div className="space-y-2.5 text-left my-auto">
                    <div>
                      <p className="text-[11px] font-bold text-slate-500">Vietnamese Meaning</p>
                      <p className="text-base font-extrabold text-orange-800">{item.vietnamese}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-500">English Definition</p>
                      <p className="text-xs sm:text-sm font-medium text-slate-700 leading-snug">
                        {item.englishDef}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white border border-orange-200 p-2.5">
                      <p className="text-[11px] font-bold text-slate-500 mb-0.5">Example Sentence</p>
                      <p className="text-sm font-bold text-slate-900">
                        {highlightKeyword(item.example, item.keywordMatch)}
                      </p>
                    </div>
                  </div>

                  <p className="text-center text-xs font-semibold text-orange-700">
                    Tap card to flip back
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
