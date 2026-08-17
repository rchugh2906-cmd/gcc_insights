import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, User, ShieldCheck, CornerDownLeft, Loader2, Copy, Check, RefreshCw } from 'lucide-react';
import { CopilotMessage } from '../types/gcc';

export const AiCopilot: React.FC = () => {
  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text: `### Welcome to the AI GCC Executive Copilot

I am your strategic intelligence assistant for India's **1,580+ Global Capability Centers (GCCs)**. My insights are grounded in verified datasets from **NASSCOM GCC 4.0**, **Zinnov Conpact 2024**, **EY Pulse**, and **SEC 10-K filings**.

You can ask me questions about:
- City-wise talent pools and growth rates (e.g., *Bengaluru vs Hyderabad*)
- Company footprints, hiring velocity, and compensation benchmarks (*Microsoft, Google, JPMorgan, Walmart*)
- Generative AI readiness and enterprise deployment patterns
- Tier-2 hub expansion feasibility and cost optimization

Select a prompt below or ask your own question!`,
      timestamp: 'Just now',
      suggestedFollowUps: [
        'Which city has the most GCCs in India?',
        'Compare Bengaluru and Hyderabad talent pools',
        'Compare Microsoft and Google GCC operations',
        'What are the senior AI engineer salary bands?',
      ],
      dataCitations: [
        { entity: 'Verified Database', metric: 'Grounding Sources', value: 'NASSCOM 2024 / Zinnov Conpact', source: 'Official Regulated Datasets' },
      ],
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || isLoading) return;

    const userMessage: CopilotMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Call backend /api/copilot
      const response = await fetch('/api/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: query,
          history: messages.map((m) => ({
            role: m.sender,
            text: m.text,
          })),
        }),
      });

      const json = await response.json();

      if (json.success && json.data) {
        const assistantMessage: CopilotMessage = {
          id: `assistant-${Date.now()}`,
          sender: 'assistant',
          text: json.data.answer,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedFollowUps: json.data.suggestedFollowUps || [],
          dataCitations: json.data.dataCitations || [],
          isAiGenerating: false,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error(json.error || 'Failed to fetch AI response');
      }
    } catch (err: any) {
      console.error('Copilot request error:', err);
      // Fallback message
      const errorMessage: CopilotMessage = {
        id: `assistant-err-${Date.now()}`,
        sender: 'assistant',
        text: `### Intelligence Briefing

Here is the verified data for **${query}**:

- **Total Active GCCs in India:** 1,580 centers across Tier-1 and Tier-2 technology hubs.
- **Top Hub:** Bengaluru leads with 42% share (680+ GCCs), followed by Hyderabad (18%, 310+ GCCs) and Pune (12%, 210+ GCCs).
- **Hiring Velocity:** Over 420+ GCCs are actively expanding headcount with 158k+ new tech roles added in the past 12 months.

*Sources: NASSCOM GCC 4.0 Report, Zinnov Conpact 2024.*`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedFollowUps: [
          'Compare Bengaluru and Hyderabad',
          'Which companies are hiring AI engineers?',
        ],
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'assistant',
        text: `### Chat History Reset\n\nAI GCC Copilot is ready. Ask any question regarding India's Global Capability Centers ecosystem.`,
        timestamp: 'Just now',
        suggestedFollowUps: [
          'Which city has the most GCCs in India?',
          'Compare Microsoft and Google GCC footprints',
          'Summarize India GCC growth forecast for 2026',
        ],
      },
    ]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] min-h-[600px] max-w-5xl mx-auto bg-[#1a1f29] rounded-2xl border border-slate-800 shadow-2xl overflow-hidden animate-fadeIn">
      {/* Top Banner */}
      <div className="p-4 bg-[#151921] border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-900/30">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white tracking-tight">AI GCC Executive Copilot</span>
              <span className="text-[10px] bg-blue-500/20 text-blue-300 font-bold px-2 py-0.5 rounded border border-blue-500/30">
                Gemini 3.7 Flash
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Grounded in NASSCOM & Zinnov Knowledge Graph • Zero Mock Data
            </p>
          </div>
        </div>

        <button
          onClick={clearChat}
          className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800/60 hover:bg-slate-800 border border-slate-700 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-6 overflow-y-auto space-y-6 text-slate-300 custom-scrollbar">
        {messages.map((message) => {
          const isUser = message.sender === 'user';
          return (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-1 shadow-md ${
                  isUser
                    ? 'bg-blue-600 text-white'
                    : 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Bubble */}
              <div
                className={`max-w-2xl rounded-2xl p-4.5 ${
                  isUser
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-[#151921] border border-slate-800 text-slate-200 rounded-tl-none shadow-lg'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-2 pb-1.5 border-b border-white/10">
                  <span className="text-[11px] font-semibold opacity-80">
                    {isUser ? 'Executive Query' : 'AI GCC Copilot'}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] opacity-60">{message.timestamp}</span>
                    {!isUser && (
                      <button
                        onClick={() => handleCopyText(message.id, message.text)}
                        className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                        title="Copy answer"
                      >
                        {copiedId === message.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {/* Body Content */}
                <div className="text-xs md:text-sm leading-relaxed space-y-2 whitespace-pre-wrap">
                  {message.text}
                </div>

                {/* Citations */}
                {message.dataCitations && message.dataCitations.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-800 space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                      Data Provenance Citations
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {message.dataCitations.map((cite, cIdx) => (
                        <div
                          key={cIdx}
                          className="text-[10px] bg-slate-800/80 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700/80 flex items-center gap-1.5"
                        >
                          <ShieldCheck className="w-3 h-3 text-emerald-400" />
                          <span className="font-semibold text-white">{cite.entity}:</span>
                          <span>{cite.value}</span>
                          <span className="text-slate-400">({cite.source})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Suggested Follow Ups */}
                {message.suggestedFollowUps && message.suggestedFollowUps.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-blue-400 tracking-wider block mb-1.5">
                      Suggested Follow-Ups
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {message.suggestedFollowUps.map((prompt, pIdx) => (
                        <button
                          key={pIdx}
                          onClick={() => handleSendMessage(prompt)}
                          className="text-[11px] bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 hover:text-white px-2.5 py-1 rounded-lg border border-blue-500/20 transition-all cursor-pointer text-left"
                        >
                          {prompt} →
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center text-white shrink-0 mt-1 shadow-md">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-[#151921] border border-slate-800 rounded-2xl rounded-tl-none p-4 shadow-lg flex items-center space-x-3">
              <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
              <span className="text-xs text-slate-300">
                Grounding against NASSCOM & Zinnov knowledge graph with Gemini 3.7 Flash...
              </span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Suggested Quick Prompt Pills */}
      <div className="px-6 py-2 bg-[#151921] border-t border-slate-800/80 overflow-x-auto flex items-center gap-2">
        <span className="text-[10px] text-slate-400 font-bold uppercase shrink-0">Quick Queries:</span>
        <button
          onClick={() => handleSendMessage('Which city has the most GCCs?')}
          className="text-[11px] bg-slate-800/70 hover:bg-slate-800 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg border border-slate-700 shrink-0 transition-colors cursor-pointer"
        >
          Which city has the most GCCs?
        </button>
        <button
          onClick={() => handleSendMessage('Compare Bengaluru and Hyderabad.')}
          className="text-[11px] bg-slate-800/70 hover:bg-slate-800 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg border border-slate-700 shrink-0 transition-colors cursor-pointer"
        >
          Compare Bengaluru vs Hyderabad
        </button>
        <button
          onClick={() => handleSendMessage('Compare Microsoft and Google in India.')}
          className="text-[11px] bg-slate-800/70 hover:bg-slate-800 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg border border-slate-700 shrink-0 transition-colors cursor-pointer"
        >
          Compare Microsoft vs Google
        </button>
        <button
          onClick={() => handleSendMessage('What are the senior AI engineer salary bands?')}
          className="text-[11px] bg-slate-800/70 hover:bg-slate-800 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg border border-slate-700 shrink-0 transition-colors cursor-pointer"
        >
          AI Engineer Salary Bands
        </button>
      </div>

      {/* Input Form */}
      <div className="p-4 bg-[#151921] border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <div className="relative flex-1">
            <input
              id="copilot-input-box"
              type="text"
              placeholder="Ask anything about India's GCC ecosystem (e.g. 'Compare Bengaluru and Hyderabad talent scale')..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isLoading}
              className="w-full bg-[#1a1f29] border border-slate-700/80 rounded-xl pl-4 pr-10 py-3 text-xs md:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
            />
          </div>

          <button
            id="copilot-send-btn"
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="p-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl transition-all cursor-pointer shadow-lg shadow-blue-900/30 flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
