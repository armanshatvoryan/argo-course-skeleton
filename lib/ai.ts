/**
 * Provider-agnostic AI client. Reads AI_PROVIDER + AI_API_KEY from the
 * environment and dispatches to the matching free-tier adapter.
 *
 * Set these in .env.local (see .env.example):
 *   AI_PROVIDER=gemini   (or "groq")
 *   AI_API_KEY=your-key-here
 */
export async function askAI(prompt: string): Promise<string> {
  const provider = process.env.AI_PROVIDER;
  const apiKey = process.env.AI_API_KEY;

  if (provider === "gemini") {
    return askGemini(prompt, apiKey);
  }
  if (provider === "groq") {
    return askGroq(prompt, apiKey);
  }

  throw new Error(
    'AI provider is not set up. Open ".env.local" and set AI_PROVIDER ' +
      '(either "gemini" or "groq") and AI_API_KEY to a free key from that ' +
      "provider. See README.md for links."
  );
}

async function askGemini(prompt: string, apiKey?: string): Promise<string> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    }
  );

  if (!res.ok) {
    throw new Error(`Gemini request failed: ${res.status} ${await res.text()}`);
  }

  const data = await res.json();
  return data.candidates[0].content.parts[0].text;
}

async function askGroq(prompt: string, apiKey?: string): Promise<string> {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    throw new Error(`Groq request failed: ${res.status} ${await res.text()}`);
  }

  const data = await res.json();
  return data.choices[0].message.content;
}
