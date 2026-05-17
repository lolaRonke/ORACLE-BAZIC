// api/oracle.js
// Fonction serverless Vercel — proxy sécurisé vers l'API Anthropic
// Ta clé API reste cachée côté serveur, jamais exposée dans le navigateur

export default async function handler(req, res) {
  // Autoriser les requêtes depuis ton site
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Répondre aux pré-vérifications CORS
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  try {
    const { messages, system } = req.body;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY, // ← clé sécurisée dans Vercel
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: system || 'Tu es un oracle BaZi mystique et bienveillant.',
        messages: messages,
      }),
    });

    const data = await response.json();
    return res.status(200).json(data);

  } catch (error) {
    console.error('Erreur API Oracle:', error);
    return res.status(500).json({ error: 'Erreur du serveur oracle' });
  }
}
