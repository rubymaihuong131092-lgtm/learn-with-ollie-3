import {CENTER_INFO, MODULE_ORDER} from '../data/unitsData';
import type {PolaroidShot, StudentInfo, UnitConfig, UnitProgress} from '../types/ollie';

function renderReportCanvas(
  unit: UnitConfig,
  student: StudentInfo,
  progress: UnitProgress,
  bestStreak: number,
  polaroids: PolaroidShot[],
): HTMLCanvasElement {
  const width = 1200;
  const height = 1540;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = '#EA580C';
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, width - 48, height - 48);

  ctx.strokeStyle = '#FDBA74';
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 40, width - 80, height - 80);

  ctx.fillStyle = '#FFF7ED';
  ctx.fillRect(46, 46, width - 92, 230);

  ctx.fillStyle = '#F95700';
  ctx.beginPath();
  ctx.arc(148, 128, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('S.K.G', 148, 138);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#C2410C';
  ctx.font = '800 32px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(CENTER_INFO.name, 220, 114);

  ctx.fillStyle = '#334155';
  ctx.font = '600 20px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(`${CENTER_INFO.address}  ·  Hotline: ${CENTER_INFO.hotline}`, 220, 152);

  ctx.fillStyle = '#EA580C';
  ctx.font = '800 26px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText('ACHIEVEMENT REPORT CARD · LEARN WITH OLLIE 3', 220, 200);

  ctx.fillStyle = '#475569';
  ctx.font = '700 20px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(unit.title, 220, 236);

  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#FED7AA';
  ctx.lineWidth = 2.5;
  ctx.fillRect(80, 310, 1040, 190);
  ctx.strokeRect(80, 310, 1040, 190);

  const dateStr = new Date().toLocaleDateString('vi-VN');
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 24px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(`Student Name: ${student.name}`, 115, 370);
  ctx.fillText(`Class: ${student.className}`, 115, 420);
  ctx.fillText(`Date: ${dateStr}`, 115, 470);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#EA580C';
  ctx.font = '800 24px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(`${unit.shortName} · ${unit.vocabItems.length} Words · 4 Games · 2 Songs · 1 Story`, 1085, 370);

  const totalScore = MODULE_ORDER.reduce((sum, key) => sum + progress[key].score, 0);
  const totalMistakes = MODULE_ORDER.reduce((sum, key) => sum + progress[key].mistakes, 0);
  const completedCount = MODULE_ORDER.filter((key) => progress[key].done).length;

  const kpis = [
    {label: 'TOTAL SCORE', value: `${totalScore} pts`, bg: '#FFF7ED', border: '#FDBA74', fg: '#C2410C'},
    {
      label: 'COMPLETED',
      value: `${completedCount} / ${MODULE_ORDER.length}`,
      bg: '#F0F9FF',
      border: '#7DD3FC',
      fg: '#0369A1',
    },
    {label: 'SPEED STREAK', value: `${bestStreak}x (<5s)`, bg: '#FEFCE8', border: '#FDE047', fg: '#A16207'},
    {label: 'MISTAKES', value: `${totalMistakes}`, bg: '#FEF2F2', border: '#FCA5A5', fg: '#B91C1C'},
  ];

  kpis.forEach((kpi, idx) => {
    const x = 80 + idx * 266;
    ctx.fillStyle = kpi.bg;
    ctx.strokeStyle = kpi.border;
    ctx.lineWidth = 2;
    ctx.fillRect(x, 536, 242, 120);
    ctx.strokeRect(x, 536, 242, 120);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#475569';
    ctx.font = '700 18px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(kpi.label, x + 121, 578);
    ctx.fillStyle = kpi.fg;
    ctx.font = '800 32px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(kpi.value, x + 121, 628);
  });

  ctx.fillStyle = '#EA580C';
  ctx.fillRect(80, 694, 1040, 56);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 20px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText('LEARNING MODULE', 108, 730);
  ctx.textAlign = 'center';
  ctx.fillText('STATUS', 640, 730);
  ctx.fillText('SCORE', 820, 730);
  ctx.fillText('MISTAKES', 1000, 730);

  MODULE_ORDER.forEach((key, idx) => {
    const y = 750 + idx * 72;
    const item = progress[key];
    ctx.fillStyle = idx % 2 === 0 ? '#FFFFFF' : '#FFF7ED';
    ctx.fillRect(80, y, 1040, 72);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(80, y, 1040, 72);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 20px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(unit.moduleLabels[key], 108, y + 44);

    ctx.textAlign = 'center';
    ctx.fillStyle = item.done ? '#047857' : '#64748B';
    ctx.font = '800 19px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(item.done ? 'DONE' : 'IN PROGRESS', 640, y + 44);

    ctx.fillStyle = '#C2410C';
    ctx.font = '800 22px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(`${item.score}`, 820, y + 44);

    ctx.fillStyle = '#334155';
    ctx.font = '700 22px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(`${item.mistakes}`, 1000, y + 44);
  });

  ctx.textAlign = 'left';
  ctx.fillStyle = '#334155';
  ctx.font = '700 20px "Be Vietnam Pro", Arial, sans-serif';
  const polaroidLine =
    polaroids.length > 0
      ? `Magic Camera Polaroids Saved (${polaroids.length}): ${polaroids
          .slice(0, 6)
          .map((p) => p.word)
          .join(', ')}`
      : 'Magic Camera Polaroids Saved: 0 (Play Game 3 to capture photos!)';
  ctx.fillText(polaroidLine, 85, 1380);

  ctx.fillStyle = '#EA580C';
  ctx.font = '800 24px "Be Vietnam Pro", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Congratulations! Keep shining with S.K.G English Center!', width / 2, 1465);

  return canvas;
}

export function downloadReportPng(
  unit: UnitConfig,
  student: StudentInfo,
  progress: UnitProgress,
  bestStreak: number,
  polaroids: PolaroidShot[],
) {
  const canvas = renderReportCanvas(unit, student, progress, bestStreak, polaroids);
  const url = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  const safeName = (student.name || 'student').replace(/[^a-zA-Z0-9_-]+/g, '_');
  link.href = url;
  link.download = `SKG_Ollie3_${unit.id}_${safeName}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function downloadReportPdf(
  unit: UnitConfig,
  student: StudentInfo,
  progress: UnitProgress,
  bestStreak: number,
  polaroids: PolaroidShot[],
) {
  const canvas = renderReportCanvas(unit, student, progress, bestStreak, polaroids);
  const base64Jpeg = canvas.toDataURL('image/jpeg', 0.94).split(',')[1];
  const binaryStr = atob(base64Jpeg);
  const imgBytes = new Uint8Array(binaryStr.length);
  for (let i = 0; i < binaryStr.length; i++) {
    imgBytes[i] = binaryStr.charCodeAt(i);
  }

  const pageWidthPt = 595;
  const pageHeightPt = Math.round((canvas.height / canvas.width) * pageWidthPt);
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [];
  let cursor = 0;

  const pushText = (text: string) => {
    const bytes = encoder.encode(text);
    chunks.push(bytes);
    cursor += bytes.length;
  };

  pushText('%PDF-1.4\n');
  offsets.push(cursor);
  pushText('1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n');
  offsets.push(cursor);
  pushText('2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n');
  offsets.push(cursor);
  pushText(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 4 0 R >> >> /MediaBox [0 0 ${pageWidthPt} ${pageHeightPt}] /Contents 5 0 R >>\nendobj\n`,
  );
  offsets.push(cursor);
  pushText(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`,
  );
  chunks.push(imgBytes);
  cursor += imgBytes.length;
  pushText('\nendstream\nendobj\n');

  const drawStream = `q\n${pageWidthPt} 0 0 ${pageHeightPt} 0 0 cm\n/Im0 Do\nQ\n`;
  offsets.push(cursor);
  pushText(`5 0 obj\n<< /Length ${drawStream.length} >>\nstream\n${drawStream}endstream\nendobj\n`);

  const xrefOffset = cursor;
  pushText(`xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n`);
  offsets.forEach((off) => {
    pushText(`${String(off).padStart(10, '0')} 00000 n \n`);
  });
  pushText(`trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  const blob = new Blob(chunks as BlobPart[], {type: 'application/pdf'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = (student.name || 'student').replace(/[^a-zA-Z0-9_-]+/g, '_');
  link.href = url;
  link.download = `SKG_Ollie3_${unit.id}_${safeName}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
