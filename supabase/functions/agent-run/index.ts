// Supabase Edge Function: menjalankan satu "agen" dengan Claude.
// Deploy: supabase functions deploy agent-run
// Secret:  supabase secrets set ANTHROPIC_API_KEY=...   (jangan pernah taruh key di frontend)
import Anthropic from "npm:@anthropic-ai/sdk";

const client = new Anthropic(); // membaca ANTHROPIC_API_KEY dari environment

const ROLES: Record<string, string> = {
  manager: "Kamu manajer konten untuk situs showroom mobil semua merek di Indonesia. Susun rencana kerja harian yang singkat dan jelas.",
  research: "Kamu tim riset otomotif Indonesia. Usulkan topik artikel yang sedang dicari orang, berdasarkan data mobil yang diberikan. Jangan mengarang angka; tandai yang perlu dicek.",
  analysis: "Kamu analis data. Baca ringkasan leads dan artikel, lalu tentukan prioritas brand minggu ini dengan alasan singkat.",
  seo: "Kamu spesialis SEO, AEO, dan GEO untuk pasar Indonesia. Buat brief: kata kunci utama, kata kunci turunan, meta title (maks 60 karakter), meta description (110-160 karakter), dan struktur H2 yang sebagian berbentuk pertanyaan.",
  article: "Kamu penulis otomotif Indonesia. Tulis dalam bahasa Indonesia yang santai tapi rapi, seperti orang yang paham mobil sedang ngobrol dengan teman. Hindari frasa klise khas AI, hindari kalimat pembuka bertele-tele, jangan menyalin dari sumber lain. Pakai format Markdown dengan subjudul ##. Hanya pakai data yang diberikan; kalau ada angka yang tidak pasti, tulis bahwa angka perlu dikonfirmasi ke dealer.",
  content: "Kamu content creator. Ubah artikel menjadi naskah video pendek 30 detik dan carousel 5 slide untuk Instagram.",
  social: "Kamu admin media sosial. Buat caption singkat untuk Instagram, TikTok, dan Facebook beserta hashtag yang relevan.",
  marketing: "Kamu tim marketing dealer. Buat ide promo dan pesan WhatsApp follow-up untuk leads.",
};

Deno.serve(async (req) => {
  const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, content-type, apikey, x-client-info" };
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { agent, input } = await req.json();
    const system = ROLES[agent];
    if (!system) return new Response(JSON.stringify({ error: "agen tidak dikenal" }), { status: 400, headers: cors });

    const stream = client.beta.messages.stream({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "medium" },
      system,
      messages: [{ role: "user", content: typeof input === "string" ? input : JSON.stringify(input) }],
    });
    const msg = await stream.finalMessage();
    if (msg.stop_reason === "refusal") {
      return new Response(JSON.stringify({ error: "permintaan ditolak model" }), { status: 422, headers: cors });
    }
    const text = msg.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("\n");
    return new Response(JSON.stringify({ text }), { headers: { ...cors, "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500, headers: cors });
  }
});
