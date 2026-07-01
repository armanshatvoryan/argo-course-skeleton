import { askAI } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    const text = await askAI(prompt);
    return Response.json({ text });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}
