import { useEffect, useRef, useState } from "react";

type Msg = { from: "user" | "assistant"; text: string };

const STORAGE_KEY = "bmsce_assistant_conversation";

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [{ from: "assistant", text: "Hi, I'm the BMSCE assistant. Ask me about admissions, courses, or campus." }];
    } catch {
      return [{ from: "assistant", text: "Hi, I'm the BMSCE assistant. Ask me about admissions, courses, or campus." }];
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement | null>(null);
  const [useSiteKnowledge, setUseSiteKnowledge] = useState(true);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [messages]);

  async function send(prompt: string) {
    setError(null);
    setLoading(true);
    const userMsg: Msg = { from: "user", text: prompt };
    setMessages((m) => [...m, userMsg]);

    try {
      const resp = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, useSiteKnowledge }),
      });

      if (!resp.ok) {
        const txt = await resp.text();
        throw new Error(txt || "assistant error");
      }

      const data = await resp.json();
      const reply: string = data?.reply ?? "Sorry, I couldn't get a response.";
      setMessages((m) => [...m, { from: "assistant", text: reply }]);
      // If the server returned used knowledge, append a citation message
      if (data?.usedKnowledge) {
        setMessages((m) => [...m, { from: "assistant", text: `\n(Using site info)\n${data.usedKnowledge}` }]);
      }
    } catch (err: any) {
      setError(err.message ?? String(err));
      setMessages((m) => [...m, { from: "assistant", text: "Sorry, there was an error. Try again later." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed right-6 bottom-6 z-50">
      {open ? (
        <div className="w-96 bg-white border border-slate-200 shadow-xl rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-blue-600 text-white flex items-center justify-between">
            <div className="font-semibold">BMSCE Assistant</div>
            <div className="flex items-center gap-2">
              {loading && <div className="text-sm opacity-80">Thinking…</div>}
              <button onClick={() => setOpen(false)} className="opacity-90 hover:opacity-100">✕</button>
            </div>
          </div>

          <div ref={ref} className="p-3 h-72 overflow-auto space-y-3 bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`px-3 py-2 rounded-lg max-w-[80%] ${m.from === "user" ? "bg-blue-600 text-white" : "bg-white border border-slate-200"}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {error && <div className="text-red-600 text-sm">{error}</div>}
          </div>

          <div className="p-3 border-t border-slate-100">
            <div className="flex gap-2 items-center">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={useSiteKnowledge} onChange={(e) => setUseSiteKnowledge(e.target.checked)} className="h-4 w-4" />
                <span>Use site knowledge</span>
              </label>
            </div>
            <div className="mt-2 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { const t = input.trim(); if (t) { send(t); setInput(""); } } }}
                className="flex-1 h-10 px-3 rounded-md border border-slate-200 focus:outline-none"
                placeholder="Ask about admissions, courses, placements..."
                aria-label="Ask the assistant"
              />
              <button
                onClick={() => { const t = input.trim(); if (!t) return; send(t); setInput(""); }}
                className="h-10 px-3 rounded-md bg-blue-600 text-white"
                disabled={loading}
              >
                Send
              </button>
            </div>
            <div className="mt-2 text-xs text-slate-500">Responses are powered by an AI model via the site API. Toggle site knowledge to include department info in answers.</div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open assistant"
          className="h-14 w-14 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center"
        >
          🤖
        </button>
      )}
    </div>
  );
}
