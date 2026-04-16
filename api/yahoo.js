export default async function handler(req, res) {
  // Autoriser les appels depuis votre tableau de bord
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET");

  const { symbol, interval, range } = req.query;

  if (!symbol) {
    return res.status(400).json({ error: "Paramètre symbol manquant" });
  }

  const url = `https://query2.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=${interval || "1d"}&range=${range || "1d"}`;

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "Accept": "application/json",
        "Accept-Language": "fr-FR,fr;q=0.9"
      }
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: "Erreur Yahoo Finance" });
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ error: "Erreur serveur", detail: e.message });
  }
}
