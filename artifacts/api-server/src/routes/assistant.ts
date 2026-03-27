import { Router } from "express";
import fetch from "node-fetch";
import fs from "fs";
import path from "path";

const router = Router();

type AssistReq = {
  prompt?: string;
  messages?: Array<{ role: string; content: string }>;
  model?: string;
  useSiteKnowledge?: boolean;
  conversationId?: string;
};

// Simple in-memory rate limiter per IP: allow 30 requests per minute
const rateMap = new Map<string, { count: number; windowStart: number }>();
const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 30;

function rateCheck(ip: string) {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry) {
    rateMap.set(ip, { count: 1, windowStart: now });
    return true;
  }
  if (now - entry.windowStart > WINDOW_MS) {
    rateMap.set(ip, { count: 1, windowStart: now });
    return true;
  }
  if (entry.count >= MAX_PER_WINDOW) return false;
  entry.count += 1;
  return true;
}

// Read a bit of site content (department names & descriptions) to augment prompts.
function loadSiteKnowledge() {
  try {
  const fp = path.join(__dirname, "..", "..", "..", "college-website", "src", "data", "mock-data.ts");
    // Note: path above assumes repository layout; if it differs, this will fail gracefully.
    if (!fs.existsSync(fp)) return null;
    const raw = fs.readFileSync(fp, "utf8");
    // Extract department blocks and short description lines (simple heuristic)
    const deptMatches = [...raw.matchAll(/name:\s*"([^"]+)"[\s\S]*?description:\s*"([^"]+)"/g)];
    if (!deptMatches.length) return null;
    const snippets = deptMatches.map((m: any) => `- ${m[1]}: ${m[2]}`);
    return `Site information (departments):\n${snippets.join("\n")}`;
  } catch (err) {
    return null;
  }
}

const siteKnowledge = loadSiteKnowledge();

router.post("/assistant", async (req, res) => {
  const body: AssistReq = req.body || {};

  const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
  if (!OPENAI_API_KEY) {
    return res.status(500).json({ error: "OPENAI_API_KEY not configured on server" });
  }

  const ip = (req.headers["x-forwarded-for"] as string) || req.ip || req.socket.remoteAddress || "unknown";
  if (!rateCheck(ip)) return res.status(429).json({ error: "rate_limited" });

  const model = body.model || process.env.OPENAI_MODEL || "gpt-4o-mini";

  const userMessages = body.messages ?? (body.prompt ? [{ role: "user", content: body.prompt }] : []);

  // Build system message with site knowledge if requested and available
  const systemMessages: Array<{ role: string; content: string }> = [];
  let usedKnowledge: string | null = null;
  if (body.useSiteKnowledge && siteKnowledge) {
    // Truncate knowledge to reasonable length to keep tokens under control
    usedKnowledge = siteKnowledge.slice(0, 3000);
    systemMessages.push({ role: "system", content: `You are the official assistant for BMS College of Engineering. Use the following site information when relevant:\n${usedKnowledge}` });
  } else {
    systemMessages.push({ role: "system", content: `You are the official assistant for BMS College of Engineering. Provide concise, helpful, and accurate answers.` });
  }

  const messages = [...systemMessages, ...userMessages];

  try {
    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: 1000,
        temperature: 0.1,
      }),
    });

    if (!resp.ok) {
      const text = await resp.text();
      return res.status(502).json({ error: "OpenAI error", detail: text });
    }

    const data = await resp.json();
    const reply = data?.choices?.[0]?.message?.content ?? data?.choices?.[0]?.text ?? null;

    return res.json({ reply, raw: data, usedKnowledge });
  } catch (err: any) {
    return res.status(500).json({ error: "failed to call OpenAI", detail: err.message ?? String(err) });
  }
});

export default router;
