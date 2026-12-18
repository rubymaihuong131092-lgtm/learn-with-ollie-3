import React, {useEffect, useRef, useState} from 'react';
import type {MainTopic, UnitConfig} from '../types/ollie';

const TEACHER_AVATAR_URL = '/assets/aistudio/image_f10f8ae6.png';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isError?: boolean;
}

interface TeacherChatWidgetProps {
  activeUnit: UnitConfig;
  activeTopic: MainTopic;
  studentName?: string;
}

export const TeacherChatWidget: React.FC<TeacherChatWidgetProps> = ({
  activeUnit,
  activeTopic,
  studentName,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({behavior: 'smooth'});
    }
  }, [messages, isSending, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  const greetingName = studentName && studentName !== 'S.K.G Student' ? studentName : 'con';

  const quickPrompts = [
    `Gợi ý cách nhớ từ vựng ${activeUnit.shortName}`,
    `Mẹo chơi trò chơi ${activeUnit.shortName}`,
    `Kể tóm tắt câu chuyện ${activeUnit.shortName}`,
  ];

  const sendMessage = async (rawText: string) => {
    const cleanText = rawText.trim();
    if (!cleanText || isSending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: cleanText,
    };

    const historyForApi = messages
      .filter((m) => !m.isError)
      .slice(-8)
      .map((m) => ({role: m.role, text: m.text}));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          message: cleanText,
          activeUnitId: activeUnit.id,
          activeTopic,
          history: historyForApi,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Cô chưa thể trả lời lúc này. Con thử gửi lại nhé!');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply as string,
        },
      ]);
    } catch (err) {
      const errMessage =
        err instanceof Error && err.message
          ? err.message
          : 'Kết nối tạm thời bị gián đoạn. Con thử hỏi lại cô nhé!';
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text: errMessage,
          isError: true,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleResetChat = () => {
    setMessages([]);
    setInput('');
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-1.5">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Mở khung chat hỏi bài cô giáo S.K.G"
          className="group relative flex flex-col items-center focus:outline-none"
        >
          <span className="relative block w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full overflow-hidden border-[3px] border-orange-500 ring-4 ring-white shadow-xl bg-orange-100 transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
            <img
              src={TEACHER_AVATAR_URL}
              alt="Cô giáo Trung tâm Ngoại ngữ S.K.G"
              className="w-full h-full object-cover object-[50%_15%]"
            />
          </span>
          <span
            aria-hidden="true"
            className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-sm"
          />
          <span className="mt-1 px-2.5 py-0.5 rounded-lg bg-orange-600 group-hover:bg-orange-700 text-white text-[11px] font-extrabold shadow-md border border-white/80 whitespace-nowrap transition-colors">
            Hỏi cô S.K.G
          </span>
        </button>
      </div>
    );
  }

  return (
    <section
      aria-label="Trợ lý học tập AI Trung tâm Ngoại ngữ S.K.G"
      className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-50 w-[calc(100vw-1.5rem)] sm:w-[390px] h-[min(540px,80vh)] rounded-2xl border-2 border-orange-300 bg-white shadow-2xl flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white px-3.5 py-2.5 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-white shrink-0 bg-orange-100">
            <img
              src={TEACHER_AVATAR_URL}
              alt="Cô giáo S.K.G"
              className="w-full h-full object-cover object-[50%_15%]"
            />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold leading-tight truncate">
              Cô giáo S.K.G · Trợ lý AI
            </h2>
            <p className="text-[11px] font-semibold text-orange-100 truncate">
              Đang hỗ trợ {activeUnit.shortName} &amp; toàn bộ Unit 1–8
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleResetChat}
              className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-extrabold text-white transition-colors"
            >
              Chat mới
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Thu gọn khung chat"
            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white text-base font-extrabold flex items-center justify-center transition-colors"
          >
            ×
          </button>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-orange-50/45">
        {/* Welcome Card */}
        <div className="flex items-start gap-2">
          <img
            src={TEACHER_AVATAR_URL}
            alt="Cô giáo S.K.G"
            className="w-8 h-8 rounded-full object-cover object-[50%_15%] border border-orange-300 shrink-0 mt-0.5"
          />
          <div className="bg-white border border-orange-200 rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-sm text-slate-800 shadow-xs space-y-2 max-w-[88%]">
            <p className="font-semibold leading-relaxed">
              Chào {greetingName}! Cô là trợ lý học tập của{' '}
              <span className="font-extrabold text-orange-700">Trung tâm Ngoại ngữ S.K.G</span>.
              Con đang học <span className="font-extrabold text-orange-700">{activeUnit.title}</span> — cứ hỏi cô từ vựng, cách đọc, bài hát, câu chuyện hay gợi ý đáp án bài tập nhé!
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isSending}
                  onClick={() => void sendMessage(prompt)}
                  className="text-left px-2.5 py-1 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-xs font-bold text-orange-800 transition-colors disabled:opacity-60"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {messages.map((msg) =>
          msg.role === 'user' ? (
            <div key={msg.id} className="flex justify-end">
              <div className="bg-orange-600 text-white rounded-2xl rounded-tr-sm px-3.5 py-2 text-sm font-semibold leading-relaxed shadow-xs max-w-[84%] whitespace-pre-line">
                {msg.text}
              </div>
            </div>
          ) : (
            <div key={msg.id} className="flex items-start gap-2">
              <img
                src={TEACHER_AVATAR_URL}
                alt="Cô giáo S.K.G"
                className="w-8 h-8 rounded-full object-cover object-[50%_15%] border border-orange-300 shrink-0 mt-0.5"
              />
              <div
                className={`rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-sm leading-relaxed shadow-xs max-w-[86%] whitespace-pre-line ${
                  msg.isError
                    ? 'bg-rose-50 border border-rose-300 text-rose-800 font-semibold'
                    : 'bg-white border border-orange-200 text-slate-800 font-medium'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ),
        )}

        {isSending && (
          <div className="flex items-start gap-2">
            <img
              src={TEACHER_AVATAR_URL}
              alt="Cô giáo S.K.G"
              className="w-8 h-8 rounded-full object-cover object-[50%_15%] border border-orange-300 shrink-0 mt-0.5"
            />
            <div className="bg-white border border-orange-200 rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-xs font-bold text-orange-700 shadow-xs animate-pulse">
              Cô đang xem bài và chuẩn bị gợi ý cho con...
            </div>
          </div>
        )}

        <div ref={listEndRef} />
      </div>

      {/* Input Area */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-orange-200 bg-white p-2.5 flex items-center gap-2 shrink-0"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nhập câu hỏi bài tập cho cô..."
          disabled={isSending}
          maxLength={1000}
          className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-orange-200 bg-orange-50/40 focus:bg-white focus:border-orange-500 focus:outline-none text-sm font-medium text-slate-900 placeholder:text-slate-400"
        />
        <button
          type="submit"
          disabled={isSending || !input.trim()}
          className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:bg-orange-300 text-white text-sm font-extrabold transition-colors shrink-0"
        >
          Gửi
        </button>
      </form>
    </section>
  );
};
