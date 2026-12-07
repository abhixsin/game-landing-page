export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const uid = String(req.query?.uid || "").trim();
  if (!/^\d{9,10}$/.test(uid)) {
    return res.status(400).json({ error: "Invalid Genshin UID. Must be 9 or 10 digits." });
  }

  try {
    const upstream = await fetch(`https://enka.network/api/uid/${uid}/`, {
      headers: {
        "User-Agent": "NexusGameHub/1.0 (https://github.com/abhixsin/game-landing-page)",
        Accept: "application/json",
      },
    });

    const text = await upstream.text();
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=120");
    return res.status(upstream.status).send(text);
  } catch (err) {
    return res.status(502).json({ error: "Failed to reach Enka.Network", detail: err?.message || "Unknown error" });
  }
}
