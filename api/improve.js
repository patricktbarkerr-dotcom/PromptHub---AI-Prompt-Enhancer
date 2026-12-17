export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { prompt, systemPrompt } = req.body;
  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ parts: [{ text: prompt }] }]
      })
    }
  );
  const data = await r.json();
  res.status(200).json({ text: data?.candidates?.[0]?.content?.parts?.[0]?.text || "" });
}
