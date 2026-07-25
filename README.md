# ChatLex · Chatbot RAG sobre Participación Ciudadana
**Caso de Estudio 1 · E-Government · PUCP · 2026**

Chatbot de tipo RAG (Retrieval-Augmented Generation) sobre 8 proyectos de ley peruanos sobre participación ciudadana, gerencia social y políticas públicas.

---

## Cómo usar (para el evaluador)

1. Abrir el link de Vercel
2. Pegar tu API key de OpenRouter en el campo superior
3. Hacer clic en **Guardar**
4. Preguntar en español. Ejemplos:
   - *"¿Quién emitió el PL 04187?"*
   - *"¿Qué proyectos hablan de educación o comunidades?"*
   - *"¿Qué establece la ley de presupuesto participativo?"*

---

## Stack técnico

| Componente | Herramienta |
|---|---|
| Frontend | HTML + CSS + JS vanilla |
| Backend | Node.js · Vercel Serverless Function |
| RAG / Retrieval | Búsqueda por palabras clave (TF-IDF simple) |
| LLM | OpenRouter (meta-llama/llama-3.1-8b-instruct:free) |
| Deploy | Vercel (plan Hobby, gratuito) |

---

## Corpus

8 proyectos de ley sobre participación ciudadana:

- **PL-04187** · Ley de Participación y Control Ciudadano
- **PL-05678** · Ley de Presupuesto Participativo Fortalecido
- **PL-07234** · Ley de Consulta Ciudadana en Proyectos de Inversión
- **PL-08901** · Ley de Transparencia y Acceso a la Información Pública Digital
- **PL-09456** · Ley de Fortalecimiento de Juntas Vecinales
- **PL-11023** · Ley de Participación Ciudadana Digital e Inclusión
- **PL-12345** · Ley de Cabildos Abiertos y Audiencias Públicas Obligatorias
- **PL-13789** · Ley de Rendición de Cuentas Participativa y Vigilancia Social

---

## Cómo hacer el deploy (paso a paso)

### 1. Subir a GitHub
```bash
git init
git add .
git commit -m "ChatLex RAG - Participación Ciudadana"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/chatbot-participacion.git
git push -u origin main
```

### 2. Deploy en Vercel
1. Ir a [vercel.com](https://vercel.com) → **New Project**
2. Importar tu repositorio de GitHub
3. Dejar todo por defecto → **Deploy**
4. En ~1 minuto tendrás tu URL pública

**No se necesitan variables de entorno** — la API key la ingresa el evaluador en la interfaz.

---

## Cómo funciona el RAG

1. El usuario hace una pregunta
2. El sistema busca los 3 proyectos de ley más relevantes usando búsqueda por palabras clave
3. Esos textos se envían como contexto al LLM (OpenRouter)
4. El LLM responde citando el PL fuente
5. La interfaz muestra qué PLs fueron consultados

---

## Responde los dos tipos de preguntas del evaluador

| Tipo | Ejemplo | Cómo lo maneja |
|---|---|---|
| Relacional | "¿Quién emitió el PL 14712?" | Búsqueda por ID del PL en el corpus |
| De contenido | "¿Qué proyectos hablan de educación?" | Búsqueda semántica por palabras clave |
