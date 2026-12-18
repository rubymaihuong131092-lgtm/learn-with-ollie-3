import React from 'react';
import {CENTER_INFO, MODULE_ORDER} from '../data/unitsData';
import type {PolaroidShot, StudentInfo, UnitConfig, UnitProgress} from '../types/ollie';
import {downloadReportPdf, downloadReportPng} from '../utils/reportExport';
import {SkgLogo} from './SvgAssets';

interface ReportModalProps {
  unit: UnitConfig;
  isOpen: boolean;
  onClose: () => void;
  student: StudentInfo;
  progress: UnitProgress;
  bestStreak: number;
  capturedShots: PolaroidShot[];
  onResetProgress: () => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  unit,
  isOpen,
  onClose,
  student,
  progress,
  bestStreak,
  capturedShots,
  onResetProgress,
}) => {
  if (!isOpen) return null;

  const totalScore = MODULE_ORDER.reduce((sum, key) => sum + progress[key].score, 0);
  const totalMistakes = MODULE_ORDER.reduce((sum, key) => sum + progress[key].mistakes, 0);
  const completedCount = MODULE_ORDER.filter((key) => progress[key].done).length;
  const dateLabel = new Date().toLocaleDateString('vi-VN');

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 p-3 sm:p-6 overflow-y-auto flex items-start sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Student Achievement Report Card"
    >
      <div className="w-full max-w-3xl rounded-3xl border-4 border-orange-500 bg-white shadow-2xl overflow-hidden my-4">
        <div className="bg-orange-50 border-b border-orange-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <SkgLogo className="h-14 w-auto shrink-0" />
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-orange-800">
                {CENTER_INFO.name}
              </h2>
              <p className="text-xs font-semibold text-slate-600">
                {CENTER_INFO.address} · Hotline: {CENTER_INFO.hotline}
              </p>
              <p className="text-xs font-extrabold text-orange-700 mt-0.5">
                {CENTER_INFO.courseTitle} — {unit.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-orange-300 bg-white hover:bg-orange-100 text-sm font-extrabold text-orange-800"
          >
            Close
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl border border-orange-200 bg-orange-50/40 p-4 text-sm">
            <div>
              <p className="text-xs font-bold text-slate-500">Student Name</p>
              <p className="text-base font-extrabold text-slate-900">{student.name}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500">Class</p>
              <p className="text-base font-extrabold text-orange-700">{student.className}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500">Date</p>
              <p className="text-base font-extrabold text-slate-900 tabular-nums">{dateLabel}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-3 text-center">
              <p className="text-xs font-bold text-slate-600">Total Score</p>
              <p className="text-2xl font-extrabold text-orange-700 tabular-nums">
                {totalScore} pts
              </p>
            </div>
            <div className="rounded-2xl border border-sky-200 bg-sky-50 p-3 text-center">
              <p className="text-xs font-bold text-slate-600">Completed</p>
              <p className="text-2xl font-extrabold text-sky-700 tabular-nums">
                {completedCount} / {MODULE_ORDER.length}
              </p>
            </div>
            <div className="rounded-2xl border border-amber-300 bg-amber-50 p-3 text-center">
              <p className="text-xs font-bold text-slate-600">Best Speed Streak</p>
              <p className="text-2xl font-extrabold text-amber-700 tabular-nums">{bestStreak}x</p>
            </div>
            <div className="rounded-2xl border border-red-200 bg-red-50 p-3 text-center">
              <p className="text-xs font-bold text-slate-600">Total Mistakes</p>
              <p className="text-2xl font-extrabold text-red-700 tabular-nums">{totalMistakes}</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-orange-600 text-white text-xs font-extrabold">
                  <th className="py-3 px-4">Module</th>
                  <th className="py-3 px-3 text-center">Status</th>
                  <th className="py-3 px-3 text-center">Score</th>
                  <th className="py-3 px-3 text-center">Mistakes</th>
                </tr>
              </thead>
              <tbody>
                {MODULE_ORDER.map((key, idx) => {
                  const row = progress[key];
                  return (
                    <tr
                      key={key}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-orange-50/50'}
                    >
                      <td className="py-2.5 px-4 font-bold text-slate-900">
                        {unit.moduleLabels[key]}
                      </td>
                      <td className="py-2.5 px-3 text-center font-extrabold">
                        {row.done ? (
                          <span className="text-emerald-700">Done</span>
                        ) : (
                          <span className="text-slate-500">In Progress</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-center font-extrabold text-orange-700 tabular-nums">
                        {row.score}
                      </td>
                      <td className="py-2.5 px-3 text-center font-bold text-slate-700 tabular-nums">
                        {row.mistakes}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {capturedShots.length > 0 && (
            <p className="text-xs font-bold text-slate-600">
              Magic Camera Polaroids saved: {capturedShots.length} (
              {capturedShots.map((s) => s.word).join(', ')})
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={onResetProgress}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
            >
              Reset {unit.shortName} Progress
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  downloadReportPng(unit, student, progress, bestStreak, capturedShots)
                }
                className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-extrabold shadow-sm transition-colors whitespace-nowrap"
              >
                Download PNG Image
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadReportPdf(unit, student, progress, bestStreak, capturedShots)
                }
                className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-extrabold shadow-sm transition-colors whitespace-nowrap"
              >
                Download PDF Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
