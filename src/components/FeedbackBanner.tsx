import type React from 'react';
import type {FeedbackState} from '../types/ollie';
import {speakEnglish} from '../utils/audio';
import {SpeakerIcon} from './SvgAssets';

export function highlightKeyword(sentence: string, keyword: string): React.ReactNode {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = sentence.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, idx) =>
    part.toLowerCase() === keyword.toLowerCase() ? (
      <mark
        key={idx}
        className="bg-yellow-300 text-slate-950 font-extrabold px-1.5 py-0.5 rounded"
      >
        {part}
      </mark>
    ) : (
      <span key={idx}>{part}</span>
    ),
  );
}

export const FeedbackBanner: React.FC<{feedback: FeedbackState | null}> = ({feedback}) => {
  if (!feedback) return null;
  const isCorrect = feedback.type === 'correct';
  const {item} = feedback;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-2xl border-2 p-4 sm:p-5 transition-all ${
        isCorrect
          ? 'border-emerald-400 bg-emerald-50/90 text-slate-900'
          : 'border-red-500 bg-red-50 text-slate-900 animate-shake'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/10">
        <div>
          <h4 className={`text-lg font-extrabold ${isCorrect ? 'text-emerald-800' : 'text-red-700'}`}>
            {feedback.title}
          </h4>
          {feedback.customNote && (
            <p className="text-xs font-semibold text-slate-600 mt-0.5">{feedback.customNote}</p>
          )}
        </div>
        <span
          className={`text-sm font-extrabold tabular-nums ${
            isCorrect ? 'text-orange-700' : 'text-red-700'
          }`}
        >
          {feedback.pointsText}
        </span>
      </div>

      <div className="pt-3 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-5 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xl font-extrabold text-orange-700">{item.word}</span>
            <span className="text-sm font-semibold text-slate-600">{item.ipa}</span>
            <span className="text-xs font-bold text-slate-500">· {item.partOfSpeech}</span>
            <button
              type="button"
              onClick={() => void speakEnglish(`${item.word}. ${item.example}`, {rate: 0.9})}
              aria-label={`Listen to ${item.word}`}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors whitespace-nowrap"
            >
              <SpeakerIcon className="w-3.5 h-3.5" />
              <span>Listen</span>
            </button>
          </div>
          <p className="text-sm font-bold text-slate-800">
            Meaning: <span className="text-orange-700">{item.vietnamese}</span>
          </p>
        </div>

        <div className="md:col-span-7 space-y-1">
          <p className="text-xs font-semibold text-slate-600">{item.englishDef}</p>
          <p className="text-sm font-semibold text-slate-900">
            Example: {highlightKeyword(item.example, item.keywordMatch)}
          </p>
        </div>
      </div>
    </div>
  );
};
