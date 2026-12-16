// Fonction serverless Vercel : relaie l'analyse vers l'API Anthropic.
// La clé n'est jamais dans le code : variable d'environnement ANTHROPIC_API_KEY (réglages du projet Vercel).
// Facultatif : ACCESS_CODE, code que l'équipe saisit dans « Paramètres IA » pour limiter l'usage.

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Méthode non autorisée" });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: "ANTHROPIC_API_KEY absente des variables d'environnement Vercel" });
  const code = process.env.ACCESS_CODE;
  if (code && req.headers["x-access-code"] !== code) return res.status(401).json({ error: "Code d'accès invalide" });
  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const { system, user } = body;
  if (typeof system !== "string" || typeof user !== "string" || system.length > 60000 || user.length > 60000) {
    return res.status(400).json({ error: "Requête invalide" });
  }
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: "claude-sonnet-5-5", max_tokens: 16000, system, messages: [{ role: "user", content: user }] })
    });
    const j = await r.json();
    return res.status(r.status).json(j);
  } catch (e) {
    return res.status(502).json({ error: "API Anthropic injoignable" });
  }
}
