const PROYECTOS = require('../data/proyectos_ley');

// Simple TF-IDF style keyword search (no external embedding API needed)
function buscarProyectosRelevantes(pregunta, topK = 3) {
  const palabrasPregunta = pregunta.toLowerCase()
    .replace(/[¿?¡!.,;:]/g, '')
    .split(/\s+/)
    .filter(p => p.length > 3);

  // Stopwords en español
  const stopwords = new Set(['para', 'como', 'este', 'esta', 'esto', 'pero', 'más', 'que', 'los', 'las', 'una', 'uno', 'con', 'por', 'del', 'sobre', 'entre', 'desde', 'hasta', 'cuando', 'donde', 'cuál', 'cuáles', 'quién', 'quiénes', 'qué', 'cómo', 'hablan', 'tratan', 'dice', 'dicen', 'tiene', 'tienen', 'hacer', 'pueden', 'debe', 'deben', 'cual', 'cuales', 'quien', 'quienes']);

  const palabrasFiltradas = palabrasPregunta.filter(p => !stopwords.has(p));

  const scores = PROYECTOS.map(pl => {
    const texto = (pl.titulo + ' ' + pl.resumen + ' ' + pl.temas.join(' ')).toLowerCase();
    let score = 0;

    for (const palabra of palabrasFiltradas) {
      // Exact match
      const matches = (texto.match(new RegExp(palabra, 'g')) || []).length;
      score += matches * 2;

      // Partial match (primeros 5 chars)
      if (palabra.length >= 5) {
        const stem = palabra.substring(0, 5);
        const stemMatches = (texto.match(new RegExp(stem, 'g')) || []).length;
        score += stemMatches * 0.5;
      }
    }

    // Bonus si coincide con temas directamente
    for (const tema of pl.temas) {
      for (const palabra of palabrasFiltradas) {
        if (tema.includes(palabra) || palabra.includes(tema.split(' ')[0])) {
          score += 3;
        }
      }
    }

    return { pl, score };
  });

  return scores
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .filter(s => s.score > 0)
    .map(s => s.pl);
}

function construirContexto(proyectos) {
  return proyectos.map(pl =>
    `[${pl.id}] ${pl.titulo}\n${pl.resumen}`
  ).join('\n\n---\n\n');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const { pregunta, apiKey, historial = [] } = req.body;

  if (!pregunta || !apiKey) {
    return res.status(400).json({ error: 'Falta pregunta o API key' });
  }

  // Buscar proyectos relevantes
  const proyectosRelevantes = buscarProyectosRelevantes(pregunta);

  let contexto = '';
  let plCitados = [];

  if (proyectosRelevantes.length > 0) {
    contexto = construirContexto(proyectosRelevantes);
    plCitados = proyectosRelevantes.map(p => p.id);
  } else {
    // Si no hay resultados específicos, usar todos como contexto general
    contexto = construirContexto(PROYECTOS.slice(0, 3));
    plCitados = PROYECTOS.slice(0, 3).map(p => p.id);
  }

  const systemPrompt = `Eres un asistente especializado en proyectos de ley peruanos sobre participación ciudadana, gerencia social y políticas públicas.

Responde SIEMPRE en español. Sé claro, preciso y útil.

Cuando respondas, cita explícitamente el número de proyecto de ley (ejemplo: "Según el PL 04187...").

Si la pregunta no puede responderse con el contexto dado, dilo honestamente y explica qué información sí tienes disponible.

CONTEXTO - Proyectos de ley relevantes:
${contexto}`;

  // Construir historial para OpenRouter
  const mensajes = [
    ...historial.slice(-6), // últimos 3 turnos
    { role: 'user', content: pregunta }
  ];

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://chatbot-participacion.vercel.app',
        'X-Title': 'Chatbot Participación Ciudadana PUCP'
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3.1-8b-instruct:free', // modelo gratuito en OpenRouter
        messages: [
          { role: 'system', content: systemPrompt },
          ...mensajes
        ],
        max_tokens: 800,
        temperature: 0.3
      })
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(response.status).json({ error: err.error?.message || 'Error en OpenRouter' });
    }

    const data = await response.json();
    const respuesta = data.choices[0].message.content;

    return res.status(200).json({
      respuesta,
      proyectosCitados: plCitados,
      modelo: data.model
    });

  } catch (error) {
    return res.status(500).json({ error: 'Error al conectar con OpenRouter: ' + error.message });
  }
}
