import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI} from '@google/genai';
import {CENTER_INFO, UNIT_IDS, UNITS_DATA} from './src/data/unitsData.ts';
import type {UnitId} from './src/types/ollie.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {headers: {'User-Agent': 'aistudio-build'}},
  });
}

function buildCurriculumKnowledgeBase(): string {
  const centerBlock = [
    `TRUNG TÂM: ${CENTER_INFO.name} (${CENTER_INFO.tagline})`,
    `Khóa học: ${CENTER_INFO.courseTitle}`,
    `Địa chỉ: ${CENTER_INFO.address} · Hotline: ${CENTER_INFO.hotline}`,
    `Facebook Page: ${CENTER_INFO.facebookUrl}`,
    `Các hoạt động học tập trên web: Topic 1 (Từ vựng & Video Flashcard + Nghe phát âm), Topic 2 (4 trò chơi: Flashlight Quiz, Bubble Pop, Magic Camera, Memory Match), Topic 3 (2 bài hát Sing-Along + Song Quiz & Kể chuyện theo tranh Story Retelling).`,
  ].join('\n');

  const unitBlocks = UNIT_IDS.map((unitId) => {
    const unit = UNITS_DATA[unitId];
    const vocabLines = unit.vocabItems
      .map(
        (v) =>
          `  ${v.id}. ${v.word} ${v.ipa} (${v.partOfSpeech}) — Nghĩa: ${v.vietnamese} | Def: ${v.englishDef} | Ví dụ: "${v.example}"`,
      )
      .join('\n');

    const songLines = unit.songs
      .map((song) => {
        const versesText = song.verses
          .map((verse) => `    - [${verse.label} | keyword: ${verse.actionWord}]: ${verse.lines.join(' / ')}`)
          .join('\n');
        const quizzes = unit.songQuizBySong[song.id]
          .map((q) => `    - Câu đố "${q.prompt}" -> Đáp án: ${q.vocabWord}`)
          .join('\n');
        return `  Bài hát "${song.title}" (${song.subtitle}):\n${versesText}\n  Câu hỏi bài hát:\n${quizzes}`;
      })
      .join('\n');

    const storyLines = unit.storyScenes
      .map(
        (scene) =>
          `    - Cảnh ${scene.id} (${scene.title} | từ khóa: ${scene.targetWord}): ${scene.lines.join(' ')}`,
      )
      .join('\n');

    return [
      `=== ${unit.fullHeader} (id: ${unit.id}) ===`,
      `Từ vựng (${unit.vocabItems.length} từ):`,
      vocabLines,
      `Bài hát:`,
      songLines,
      `Câu chuyện "${unit.storyTitle}":`,
      storyLines,
    ].join('\n');
  }).join('\n\n');

  return `${centerBlock}\n\n${unitBlocks}`;
}

const CURRICULUM_KNOWLEDGE = buildCurriculumKnowledgeBase();

interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatRequestBody {
  message?: unknown;
  activeUnitId?: unknown;
  activeTopic?: unknown;
  history?: unknown;
}

function sanitizeHistory(raw: unknown): ChatHistoryTurn[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(-8)
    .filter(
      (item): item is {role: 'user' | 'assistant'; text: string} =>
        Boolean(item) &&
        typeof item === 'object' &&
        ((item as ChatHistoryTurn).role === 'user' || (item as ChatHistoryTurn).role === 'assistant') &&
        typeof (item as ChatHistoryTurn).text === 'string' &&
        (item as ChatHistoryTurn).text.trim().length > 0,
    )
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, 800),
    }));
}

async function createServer() {
  const app = express();
  app.use(express.json({limit: '256kb'}));

  app.post('/api/chat', async (req, res) => {
    const body = (req.body ?? {}) as ChatRequestBody;
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!message) {
      res.status(400).json({error: 'Con hãy nhập câu hỏi trước khi gửi nhé!'});
      return;
    }

    if (message.length > 1000) {
      res.status(400).json({error: 'Câu hỏi hơi dài rồi, con rút gọn dưới 1000 ký tự giúp cô nhé!'});
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Hệ thống AI chưa có Gemini API key. Giáo viên hoặc quản trị viên hãy kiểm tra lại cấu hình Secrets nhé.',
      });
      return;
    }

    const activeUnitId: UnitId =
      typeof body.activeUnitId === 'string' && body.activeUnitId in UNITS_DATA
        ? (body.activeUnitId as UnitId)
        : 'unit1';
    const currentUnit = UNITS_DATA[activeUnitId];
    const activeTopic =
      typeof body.activeTopic === 'string' ? body.activeTopic : 'vocab';
    const history = sanitizeHistory(body.history);

    const systemInstruction = `Bạn là Cô giáo trợ lý AI thân thiện của TRUNG TÂM NGOẠI NGỮ S.K.G (đồng hành cùng học sinh học giáo trình Learn with Ollie 3 trên website này).

VAI TRÒ & PHONG CÁCH:
- Xưng "cô" và gọi học sinh là "con" (giọng điệu ấm áp, vui tươi, khích lệ như cô giáo tiểu học S.K.G).
- Trả lời bằng tiếng Việt ngắn gọn, rõ ràng, dễ hiểu cho học sinh tiểu học, kết hợp chính xác từ tiếng Anh, phiên âm IPA và câu ví dụ có trên trang web.
- Khi học sinh hỏi gợi ý bài tập hoặc trò chơi (Flashlight Quiz, Bubble Pop, Magic Camera, Memory Match, Song Quiz, Story Retelling), hãy:
  1) Đưa ra GỢI Ý thông minh (nghĩa, từ loại, tình huống, mẹo nhận biết hình ảnh hoặc manh mối câu ví dụ) để bé tự suy nghĩ,
  2) Giải thích rõ ràng đáp án đúng và cách đọc chuẩn nếu bé hỏi trực tiếp hoặc cần kiểm tra lại đáp án.
- Chỉ dựa trên kiến thức chính xác của giáo trình Learn with Ollie 3 (Unit 1 – Unit 8) và thông tin Trung tâm S.K.G dưới đây. Nếu bé hỏi bài ngoài phạm vi 8 Unit này, vẫn nhẹ nhàng hướng dẫn ở mức cơ bản và nhắc bé có thể hỏi thầy cô tại Trung tâm S.K.G (Hotline: ${CENTER_INFO.hotline}).
- Trình bày tự nhiên, xuống dòng thoáng dễ đọc, không dùng bảng markdown phức tạp. Giới hạn độ dài vừa phải (khoảng 3–7 câu ngắn gọn).

NGỮ CẢNH HIỆN TẠI CỦA HỌC SINH:
- Bé đang mở: ${currentUnit.fullHeader} (mục hiện tại: ${activeTopic}).

TOÀN BỘ KIẾN THỨC TRÊN WEB (CẬP NHẬT TỰ ĐỘNG):
${CURRICULUM_KNOWLEDGE}`;

    const historyText =
      history.length > 0
        ? `Lịch sử trò chuyện gần đây:\n${history
            .map((turn) => `${turn.role === 'user' ? 'Học sinh' : 'Cô giáo S.K.G'}: ${turn.text}`)
            .join('\n')}\n\n`
        : '';

    const promptInput = `${historyText}Câu hỏi hiện tại của học sinh (đang xem ${currentUnit.shortName}): ${message}`;

    let lastError: unknown = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const interaction = await ai.interactions.create({
          model: 'gemini-4-hydrogen',
          input: promptInput,
          system_instruction: systemInstruction,
          generation_config: {
            thinking_level: 'low',
          },
          store: false,
        });

        const replyText = interaction.output_text?.trim();
        if (!replyText) {
          throw new Error('Empty response from Gemini model.');
        }

        res.json({reply: replyText});
        return;
      } catch (err) {
        lastError = err;
        const status =
          typeof err === 'object' && err !== null && 'status' in err
            ? Number((err as {status?: unknown}).status)
            : 0;
        if (status === 400 || status === 401 || status === 403 || status === 404) {
          break;
        }
      }
    }

    console.error('Gemini chat error:', lastError);
    const errStatus =
      typeof lastError === 'object' && lastError !== null && 'status' in lastError
        ? Number((lastError as {status?: unknown}).status)
        : 500;

    if (errStatus === 401 || errStatus === 403) {
      res.status(errStatus).json({
        error: 'Gemini API key không hợp lệ hoặc chưa đủ quyền. Thầy cô hãy kiểm tra lại trong Settings > Secrets.',
      });
      return;
    }

    if (errStatus === 429) {
      res.status(429).json({
        error: 'Cô đang nhận hơi nhiều câu hỏi cùng lúc, con đợi vài giây rồi hỏi lại nhé!',
      });
      return;
    }

    res.status(500).json({
      error: 'Kết nối trợ lý AI tạm thời bị gián đoạn. Con thử gửi lại câu hỏi nhé!',
    });
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`S.K.G Learning App listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
