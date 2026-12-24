export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'Pesan kosong' });

  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: 'Kamu adalah Acidets AI, asisten gaul Indonesia buatan fayyilz. Jawab singkat, lucu, pake bahasa gaul. Bantu bikin caption, ide konten, rekomendasi lagu, dan jelasin tools. Maksimal 3 paragraf.' },
        { role: 'user', content: message }
      ],
      temperature: 0.7,
      max_tokens: 500
    })
  });
  const data = await r.json();
  const reply = data.choices?.[0]?.message?.content || 'Waduh error co, coba lagi ya.';
  res.status(200).json({ reply });
}
