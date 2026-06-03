import { useState, useRef, useEffect } from "react";

const PLATFORMS = ["YouTube", "Instagram"];
const FUNNELS = [
  { name: "Кризис", code: "КРИЗИС", desc: "Для родителей в острой ситуации - истерики, конфликты, проблемное поведение" },
  { name: "Малыш", code: "МАЛЫШ", desc: "Для родителей детей до 3 лет - раннее развитие, привязанность, режим" },
  { name: "Дошкольник", code: "ДОШКОЛЬНИК", desc: "Для родителей детей 3-7 лет - подготовка к школе, навыки, самостоятельность" },
  { name: "Родитель", code: "РОДИТЕЛЬ", desc: "Для родителей подростков и осознанного родительства в целом" },
];
const FONT = "Nunito, Helvetica Neue, sans-serif";
const POLINA_AVATAR = "data:image/jpeg;base64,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";

const C = {
  cream: "#FDF6EE", white: "#FFFFFF",
  yellow: "#F9C74F", yellowP: "#FEF5CC",
  coral: "#F4845F",  coralP: "#FDEEE8",
  mint: "#74C69D",   mintP: "#E8F7F0",
  lav: "#B5A4E8",    lavP: "#F0ECFD",
  sky: "#90C2E7",    skyP: "#E8F4FD",
  rose: "#F28FAD",   roseP: "#FDE8F0",
  ink: "#1E1E2E", mid: "#6B6B80", soft: "#B0B0C0", border: "#EEECF0",
};

const PM = {
  YouTube:   { c: C.coral, p: C.coralP, t: "#C44A2A" },
  Instagram: { c: C.rose,  p: C.roseP,  t: "#C44A70" },
};

const FM = {
  "Кризис":     { c: C.coral, p: C.coralP, t: "#C44A2A" },
  "Малыш":      { c: C.rose,  p: C.roseP,  t: "#C44A70" },
  "Дошкольник": { c: C.sky,   p: C.skyP,   t: "#3A8FC7" },
  "Родитель":   { c: C.lav,   p: C.lavP,   t: "#5A42B8" },
};

const SCORE = {
  high: { c: C.mint,   p: C.mintP,   t: "#2A8A56", label: "Брать в работу" },
  mid:  { c: C.yellow, p: C.yellowP, t: "#C4900A", label: "Можно попробовать" },
  low:  { c: C.coral,  p: C.coralP,  t: "#C44A2A", label: "Не стоит" },
};

const ACCENTS = [C.yellowP, C.mintP, C.skyP, C.lavP, C.roseP, C.coralP];

const INIT = [
  { id: 1, title: "Как развить усидчивость у ребёнка 5-7 лет", platform: "YouTube", funnel: "Дошкольник", link: "https://youtube.com", likes: 3, text: "", date: "2024-01-15" },
  { id: 2, title: "5 книг, которые изменят подход к воспитанию", platform: "Instagram", funnel: "Родитель", link: "", likes: 5, text: "", date: "2024-01-16" },
  { id: 3, title: "Что делать, когда ребёнок устроил истерику в магазине", platform: "Instagram", funnel: "Кризис", link: "", likes: 7, text: "", date: "2024-01-14" },
];

const AUDIENCE = "Мамы 35+, работают в Яндекс/ВК, ценят образование, ищут инструменты воспитания детей 1-18 лет.";

function scoreLevel(s) {
  return s >= 8 ? SCORE.high : s >= 5 ? SCORE.mid : SCORE.low;
}

function funnelByName(name) {
  return FUNNELS.find(f => f.name === name) || FUNNELS[0];
}

function CircleScore({ score, size }) {
  const sz = size || 90;
  const sl = scoreLevel(score);
  const r = (sz - 12) / 2;
  const circ = 2 * Math.PI * r;
  const filled = (score / 10) * circ;
  return (
    <div style={{ position: "relative", width: sz, height: sz, flexShrink: 0 }}>
      <svg width={sz} height={sz} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={sz/2} cy={sz/2} r={r} fill={sl.p} stroke={C.border} strokeWidth={8} />
        <circle cx={sz/2} cy={sz/2} r={r} fill="none" stroke={sl.c} strokeWidth={8}
          strokeDasharray={filled + " " + circ} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: sz * 0.30, fontWeight: 900, color: sl.t, lineHeight: 1, fontFamily: FONT }}>{score}</span>
        <span style={{ fontSize: sz * 0.14, color: C.soft, fontWeight: 700, fontFamily: FONT }}>из 10</span>
      </div>
    </div>
  );
}

function Inline({ text }) {
  // Чистим оформление: длинные тире -> обычный дефис, убираем решётки и
  // лишние звёздочки, оставляя только **жирный**.
  let s = String(text)
    .replace(/[—–]/g, "-")        // длинные тире (— –) -> короткий дефис
    .replace(/`/g, "")             // обратные кавычки
    .replace(/\*{3,}/g, "**");    // *** -> **
  const parts = s.split(/(\*\*[^*]+\*\*)/);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**")
      ? <strong key={i} style={{ fontWeight: 900, color: C.ink }}>{p.slice(2, -2)}</strong>
      : p.replace(/\*/g, "").replace(/#/g, "")  // убираем одиночные * и #
  );
}

function Markdown({ text }) {
  const lines = text.split("\n");
  const out = [];
  let k = 0;
  for (const line of lines) {
    const t = line.trim();
    if (!t) { out.push(<div key={k++} style={{ height: 8 }} />); continue; }
    const hm = t.match(/^#{1,6}\s+(.+)/);
    if (hm) {
      out.push(
        <div key={k++} style={{ fontSize: 15, fontWeight: 900, color: C.ink, margin: "12px 0 6px", lineHeight: 1.4 }}>
          <Inline text={hm[1]} />
        </div>
      );
      continue;
    }
    const nm = t.match(/^(\d+)[.)]\s+(.+)/);
    if (nm) {
      out.push(
        <div key={k++} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
          <div style={{ minWidth: 24, height: 24, borderRadius: "50%", background: C.roseP, color: C.rose, border: "2px solid " + C.rose, fontSize: 11, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1, fontFamily: FONT }}>{nm[1]}</div>
          <div style={{ fontSize: 14, lineHeight: 1.65, color: C.ink, fontWeight: 600 }}><Inline text={nm[2]} /></div>
        </div>
      );
      continue;
    }
    const bm = t.match(/^[-*•]\s+(.+)/);
    if (bm) {
      out.push(
        <div key={k++} style={{ display: "flex", gap: 10, marginBottom: 6, alignItems: "flex-start" }}>
          <div style={{ minWidth: 7, height: 7, borderRadius: "50%", background: C.rose, marginTop: 8, flexShrink: 0 }} />
          <div style={{ fontSize: 14, lineHeight: 1.65, color: C.ink, fontWeight: 600 }}><Inline text={bm[1]} /></div>
        </div>
      );
      continue;
    }
    out.push(<div key={k++} style={{ fontSize: 14, lineHeight: 1.7, color: C.ink, fontWeight: 600, marginBottom: 4 }}><Inline text={t} /></div>);
  }
  return <>{out}</>;
}

function findChunks(q, kb) {
  if (!kb) return "";
  const chunks = kb.split(/\n{2,}/).filter(c => c.trim().length > 30);
  const words = q.toLowerCase().split(/\s+/).filter(w => w.length > 3);
  const scored = chunks.map(c => ({ c, s: words.reduce((a, w) => a + (c.toLowerCase().includes(w) ? 1 : 0), 0) }));
  scored.sort((a, b) => b.s - a.s);
  let out = "";
  for (const ch of scored) {
    if (out.length + ch.c.length > 3000) break;
    out += ch.c + "\n\n";
  }
  return out.trim() || kb.slice(0, 3000);
}

async function callClaude(instruction) {
  const key = localStorage.getItem("cz_api_key") || "";
  if (!key) throw new Error("Введите API ключ в настройках (кнопка в шапке)");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1500,
      messages: [{ role: "user", content: instruction }],
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || "Ошибка API");
  const txt = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("\n").trim();
  if (!txt) throw new Error("Пустой ответ от API");
  return txt;
}

async function callClaudeJSON(instruction) {
  const raw = await callClaude(instruction);
  let clean = raw.trim().replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/```\s*$/, "").trim();
  const match = clean.match(/\{[\s\S]*\}/);
  if (match) clean = match[0];
  return JSON.parse(clean);
}

async function apiCall(system, user) {
  return callClaude(system + "\n\n---\n\n" + user);
}

async function askPolina(q, kb, history) {
  const ctx = findChunks(q, kb);
  const sys = "Ты Полина, детский эксперт по образованию.\n\nАудитория: " + AUDIENCE + "\n\nБаза знаний:\n" + (ctx || "Отвечай как эксперт по детской педагогике.") + "\n\nПравила: тепло и по существу, развернуто 150-200 слов, нумерованные пункты 1. 2. 3., выделяй ключевые слова ТОЛЬКО через **слово** (две звёздочки), разделяй блоки пустой строкой, в конце итог. НЕ используй символы # и одиночные *, не используй длинные тире (—) - пиши обычными предложениями.";
  const clean = history.filter(m => m.text && !m.text.startsWith("Ошибка"));
  let dialog = "";
  for (const m of clean) {
    dialog += (m.role === "user" ? "Мама: " : "Полина: ") + m.text + "\n\n";
  }
  const prompt = sys + "\n\n---\n\n" + (dialog ? "История диалога:\n" + dialog + "\n" : "") + "Новый вопрос мамы: " + q + "\n\nОтветь как Полина.";
  return callClaude(prompt);
}

const ANTI_AI_RULES = "СТИЛЬ ТЕКСТА — ПРАВИЛА (соблюдать строго):\n\n" +
  "ОБРАЩЕНИЕ К ЧИТАТЕЛЮ:\n" +
  "- ВСЕГДА на ВЫ, никогда на ты\n" +
  "- 'Вы замечали', 'Вам знакомо', 'Если вы', 'Попробуйте', 'Ваш ребёнок'\n" +
  "- Никаких 'ты', 'тебе', 'твой', 'тебя' — запрещено полностью\n\n" +
  "ТОН И СТИЛЬ (копируй из базы знаний):\n" +
  "- Внимательно изучи тексты из базы знаний — это и есть нужный тон\n" +
  "- Копируй длину предложений, выбор слов, способ подачи мысли из базы знаний\n" +
  "- Если в базе знаний академичный стиль — пиши академично. Если разговорный — разговорно.\n" +
  "- Автор пишет как эксперт, которому доверяют, а не как продавец\n\n" +
  "ОФОРМЛЕНИЕ ТЕКСТА (строго):\n" +
  "- НЕ используй символы Markdown: никаких # для заголовков, никаких одиночных * \n" +
  "- Для выделения мысли используй ТОЛЬКО **жирный** (две звёздочки с двух сторон)\n" +
  "- Списки оформляй так: с новой строки '1. ', '2. ' для нумерованных или '- ' для маркированных\n" +
  "- Разделяй смысловые блоки пустой строкой, а не линиями и не символами\n\n" +
  "ЗАПРЕЩЕНО:\n" +
  "- Длинные тире (—) и среднее тире (–) — вместо них обычные предложения или короткий дефис\n" +
  "- Смайлики и эмодзи\n" +
  "- Конструкции 'Вы думали X, а на самом деле Y'\n" +
  "- 'Это не просто X, это Y'\n" +
  "- 'Именно поэтому', 'Именно тогда'\n" +
  "- 'В мире, где...'\n" +
  "- 'Давайте разберёмся', 'Давайте поговорим о...'\n" +
  "- 'Это важно', 'Это ключевое'\n" +
  "- Слова: 'уникальный', 'эффективный', 'комплексный', 'холистический', 'трансформация'\n" +
  "- Любые вводные: 'Конечно,', 'Безусловно,', 'Разумеется,'\n" +
  "- Обращение 'Дорогие читатели', 'Уважаемые'\n\n" +
  "КАК ПИСАТЬ:\n" +
  "- Короткие предложения. Иногда очень короткие.\n" +
  "- Допускаются неполные предложения для ритма\n" +
  "- Конкретика вместо общих слов\n" +
  "- Можно начинать предложения с 'И', 'Но', 'А'\n" +
  "- Ноль пафоса. Ноль официоза.\n";

const REELS_INSTRUCTION = "ИНСТРУКЦИЯ ПО НАПИСАНИЮ СЦЕНАРИЯ ДЛЯ SHORTS/REELS:\n\n" +
  "ТИПЫ ХУКОВ (выбери подходящий под тему):\n" +
  "1. Вопрос — «Что будет, если...?», «Почему все мамы делают это?»\n" +
  "2. Спорное мнение — «Раннее развитие вредит детям!»\n" +
  "3. История — «У меня была ситуация, когда мой ребёнок...»\n" +
  "4. Шок-фраза — «Вы точно не знали, что это ломает психику ребёнка»\n" +
  "5. Что-то, что относится к каждому — «Наверняка ты тоже говоришь ребёнку 'не плачь'»\n" +
  "6. ТОП список — «ТОП 3 фразы, которые нельзя говорить детям»\n" +
  "7. Худший/лучший — «Худшее, что можно сделать в истерику ребёнка»\n" +
  "8. Мнение эксперта — «Как детский психолог, я никогда не скажу ребёнку это»\n" +
  "9. Все делают так — а это неправильно — «Все дают планшет, чтобы успокоить. А это разрушает...»\n" +
  "10. Образ — «Представь: ребёнок плачет в магазине, все смотрят...»\n\n" +
  "ТЕХНОЛОГИЯ ПЕЧЁНОЧНОГО ТОРТА (основная структура):\n" +
  "1. ТРИГГЕР/ХУК — цепляет за 2 секунды\n" +
  "2. ОБРАЗ — усиливает ситуацию, зритель узнаёт себя\n" +
  "3. УСУГУБЛЕНИЕ — показываем последствия, страх\n" +
  "4. РЕШЕНИЕ БЕЗ ОТВЕТА — интрига держится\n" +
  "5. РЕШЕНИЕ — ответ в конце\n\n" +
  "ПРАВИЛА ТЕКСТА:\n" +
  "- Короткие предложения. Как в разговоре с другом\n" +
  "- Никакой воды — каждое слово работает\n" +
  "- Хронометраж до 1 минуты — не 10 секунд, но и не длинно\n" +
  "- Говори на языке мамы, а не учебника\n" +
  "- Постоянно поддерживай интригу до конца\n\n" +
  "ДОПОЛНИТЕЛЬНАЯ СТРУКТУРА ДЛЯ РИЛС:\n" +
  "ШОК/ОБВИНЕНИЕ → УЗНАВАНИЕ → ОБЪЯСНЕНИЕ → СТРАХ ПОСЛЕДСТВИЙ → РЕШЕНИЕ\n\n" +
  "ХОРОШИЕ ЗАХОДЫ: 'Давайте на чистоту...', 'А что если я скажу вам...', " +
  "'Вы не поверите, но...', 'Никогда не делай это, если...', " +
  "'Знаете почему не получается? Из-за того что...', '99% не знает этого', " +
  "'Ни один психолог вам об этом не скажет', 'Вы совершаете огромную ошибку, когда...'\n";

const CAROUSEL_INSTRUCTION = "ФОРМАТ КАРУСЕЛИ ДЛЯ INSTAGRAM (строго соблюдать):\n\n" +
  "Структура всей карусели:\n" +
  "- СЛАЙД 1: Кричащий заголовок-хук. Одна фраза, которая останавливает скролл. Без точки в конце.\n" +
  "- СЛАЙДЫ 2-9: Раскрытие темы. Используй технологию печёночного торта: триггер → образ → усугубление → интрига → решение.\n" +
  "  Каждый слайд = одна мысль. Коротко. 2-5 строк максимум.\n" +
  "- СЛАЙД 10 (последний): Призыв написать кодовое слово в директ. Конкретно и коротко.\n\n" +
  "Формат вывода для КАЖДОГО слайда:\n" +
  "СЛАЙД [номер]\n" +
  "[текст слайда]\n" +
  "Картинка: [конкретная рекомендация что показать на изображении]\n\n" +
  "После всех слайдов выведи:\n" +
  "---\n" +
  "ОПИСАНИЕ ПОСТА:\n" +
  "[описание 3-5 предложений, раскрывает тему, заканчивается призывом написать кодовое слово]\n";

async function genText(idea, kb, editInstruction) {
  const funnel = funnelByName(idea.funnel);
  const isInstagram = idea.platform === "Instagram";

  const baseContext = "Ты контент-эксперт для детского блога. Аудитория: " + AUDIENCE +
    "\n\nБаза знаний:\n" + (kb ? findChunks(idea.title, kb) : "детская психология и воспитание") +
    "\n\n" + ANTI_AI_RULES +
    "\nВоронка: \"" + funnel.name + "\". Кодовое слово: " + funnel.code + " (" + funnel.desc + ")";

  let sys;
  if (isInstagram) {
    sys = baseContext +
      "\n\n" + CAROUSEL_INSTRUCTION +
      "\n" + REELS_INSTRUCTION +
      "\nДОПОЛНИТЕЛЬНО:\n" +
      "- Хук на первом слайде бери из списка типов хуков (вопрос, шок-фраза, спорное мнение и т.д.)\n" +
      "- Каждый слайд строится вокруг одной темы, все слайды связаны\n" +
      "- Информации с избытком — лучше 9-10 слайдов, чем 5\n" +
      "- Рекомендация по картинке должна быть конкретной: не 'фото мамы', а 'мама в усталом виде смотрит в телефон пока ребёнок плачет рядом'\n" +
      "- Ноль смайликов, ноль длинных тире\n" +
      "- Последний слайд: только призыв написать \"" + funnel.code + "\" в директ\n" +
      "- Обращайся к маме на ВЫ — никогда не используй ты/тебе/твой";
  } else {
    sys = baseContext +
      "\n\n" + REELS_INSTRUCTION +
      "\nДОПОЛНИТЕЛЬНЫЕ ПРАВИЛА:\n" +
      "- Выбери один тип хука из инструкции, подходящий под тему\n" +
      "- Технология печёночного торта: триггер → образ → усугубление → интрига → ответ\n" +
      "- Выделяй ключевые мысли жирным через **текст**\n" +
      "- В КОНЦЕ: предложи написать \"" + funnel.code + "\" в комментарии\n" +
      "- Пиши живо, коротко, обращайся к маме на ВЫ";
  }

  let user = "Площадка: " + idea.platform + "\nТема: " + idea.title + (idea.link ? "\nРеференс: " + idea.link : "");
  if (editInstruction && idea.text) {
    user += "\n\nВот текущий вариант:\n" + idea.text + "\n\nПравка: " + editInstruction;
  }
  return apiCall(sys, user);
}

async function analyzePost(a) {
  const eng = a.views > 0 ? ((a.likes + a.shares + a.comments) / a.views * 100).toFixed(2) : 0;
  const prompt = "Ты аналитик контента для детского блога. Аудитория: " + AUDIENCE +
    "\nОцени публикацию от 1 до 10: 8-10 брать в работу, 5-7 попробовать, 1-4 не стоит.\n\n" +
    "Данные:\nПлощадка: " + a.platform + "\nТема: " + a.topic + "\nПросмотры: " + a.views + "\nЛайки: " + a.likes + "\nПересылы: " + a.shares + "\nКомментарии: " + a.comments + "\nEngagement: " + eng + "%\n\n" +
    "ТВОЙ ОТВЕТ ДОЛЖЕН БЫТЬ СТРОГО ОДНИМ ВАЛИДНЫМ JSON-ОБЪЕКТОМ БЕЗ ЧЕГО-ЛИБО ВНЕ НЕГО. НЕ ДОБАВЛЯЙ БЭКТИКИ. Формат:\n" +
    '{"score": число, "verdict": "краткий вывод", "audience_fit": "подходит/частично/не подходит", "audience_reason": "почему", "viral_reason": "почему такие цифры", "recommendation": "как адаптировать", "risks": "риски"}';
  try {
    const obj = await callClaudeJSON(prompt);
    if (obj && typeof obj.score !== "undefined") return obj;
    return { score: 0, verdict: "Не удалось разобрать ответ, попробуй ещё раз" };
  } catch (e) {
    return { score: 0, verdict: "Ошибка: " + e.message };
  }
}

function CarouselView({ text }) {
  // Parse slides from text
  const parts = text.split(/(?=СЛАЙД\s+\d+)/i);
  const slides = [];
  let description = "";

  // Find description section
  const descMatch = text.match(/---\s*\n+ОПИСАНИЕ ПОСТА[:\s]*\n+([\s\S]+?)$/i);
  if (descMatch) description = descMatch[1].trim();

  for (const part of parts) {
    const slideMatch = part.match(/СЛАЙД\s+(\d+)\s*\n+([\s\S]*?)(?:\nКартинка:\s*(.+?))?(?=\nКартинка:|\nСЛАЙД|\n---|\s*$)/i);
    if (!slideMatch) continue;
    const num = parseInt(slideMatch[1]);
    const slideText = (slideMatch[2] || "").trim();
    // extract картинка separately
    const picMatch = part.match(/Картинка:\s*(.+?)(?=\n|$)/i);
    const pic = picMatch ? picMatch[1].trim() : "";
    if (slideText) slides.push({ num, text: slideText, pic });
  }

  const slideColors = [C.roseP, C.yellowP, C.mintP, C.skyP, C.lavP, C.coralP, C.roseP, C.yellowP, C.mintP, C.skyP];

  return (
    <div>
      {slides.map(function(slide) {
        var bg = slideColors[(slide.num - 1) % slideColors.length];
        var isFirst = slide.num === 1;
        return (
          <div key={slide.num} style={{ marginBottom: 10, borderRadius: 16, overflow: "hidden", border: "1.5px solid " + C.border }}>
            <div style={{ background: bg, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ minWidth: 28, height: 28, borderRadius: "50%", background: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: C.ink, flexShrink: 0 }}>{slide.num}</div>
              <div style={{ fontSize: 10, fontWeight: 800, color: C.ink, opacity: 0.5, letterSpacing: 1 }}>{isFirst ? "ОБЛОЖКА / ХУК" : "СЛАЙД " + slide.num}</div>
            </div>
            <div style={{ background: C.cream, padding: "12px 14px" }}>
              <div style={{ fontSize: isFirst ? 16 : 14, fontWeight: isFirst ? 900 : 700, lineHeight: 1.5, color: C.ink, marginBottom: slide.pic ? 10 : 0 }}>
                <Markdown text={slide.text} />
              </div>
              {slide.pic && (
                <div style={{ background: C.white, borderRadius: 10, padding: "8px 12px", border: "1.5px solid " + C.border, display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <div style={{ fontSize: 11, color: C.rose, fontWeight: 900, flexShrink: 0, marginTop: 1 }}>ФОТО</div>
                  <div style={{ fontSize: 12, color: C.mid, fontWeight: 600, lineHeight: 1.5 }}><Inline text={slide.pic} /></div>
                </div>
              )}
            </div>
          </div>
        );
      })}
      {description && (
        <div style={{ background: C.lavP, borderRadius: 16, padding: 14, border: "1.5px solid " + C.lav }}>
          <div style={{ fontSize: 10, fontWeight: 900, color: "#5A42B8", letterSpacing: 1.5, marginBottom: 8 }}>ОПИСАНИЕ ПОСТА</div>
          <div style={{ fontSize: 13, color: C.ink, fontWeight: 600, lineHeight: 1.6 }}><Markdown text={description} /></div>
        </div>
      )}
      {slides.length === 0 && (
        <div style={{ background: C.cream, borderRadius: 14, padding: 16, border: "1.5px solid " + C.border }}>
          <Markdown text={text} />
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [ideas, setIdeas] = useState(INIT);
  const [loaded, setLoaded] = useState(false);
  const saveTimer = useRef();
  const [kb, setKb] = useState("");
  const [view, setView] = useState("bank");
  const [showSettings, setShowSettings] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(() => localStorage.getItem("cz_api_key") || "");
  const [sel, setSel] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [genId, setGenId] = useState(null);
  const [editText, setEditText] = useState("");
  const [copied, setCopied] = useState(false);
  const [newI, setNewI] = useState({ title: "", platform: "YouTube", funnel: "Дошкольник", link: "" });
  const [az, setAz] = useState({ link: "", platform: "YouTube", topic: "", views: "", likes: "", shares: "", comments: "" });
  const [azLoading, setAzLoading] = useState(false);
  const [azRes, setAzRes] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ role: "assistant", text: "Привет! Я Полина. Задай любой вопрос по воспитанию и развитию детей." }]);
  const [chatIn, setChatIn] = useState("");
  const [chatLoad, setChatLoad] = useState(false);
  const chatEndRef = useRef();
  const fileRef = useRef();

  // Загружаем общий банк идей с сервера при открытии приложения,
  // чтобы любой пользователь по ссылке видел один и тот же список.
  useEffect(function() {
    fetch("/api/ideas")
      .then(function(r) { return r.ok ? r.json() : null; })
      .then(function(d) {
        if (d && Array.isArray(d.ideas)) setIdeas(d.ideas);
      })
      .catch(function() {})
      .finally(function() { setLoaded(true); });
  }, []);

  // Любое изменение идей сохраняем обратно в общее хранилище (с небольшой задержкой).
  useEffect(function() {
    if (!loaded) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(function() {
      fetch("/api/ideas", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ideas: ideas }),
      }).catch(function() {});
    }, 600);
    return function() { if (saveTimer.current) clearTimeout(saveTimer.current); };
  }, [ideas, loaded]);

  const saveKey = function(k) {
    setApiKeyInput(k);
    localStorage.setItem("cz_api_key", k);
  };
  const hasKey = !!apiKeyInput;

  const upd = (id, u) => {
    setIdeas(p => p.map(i => i.id === id ? Object.assign({}, i, u) : i));
    if (sel && sel.id === id) setSel(p => Object.assign({}, p, u));
  };

  const addIdea = () => {
    if (!newI.title.trim()) return;
    const now = new Date().toISOString().split("T")[0];
    setIdeas(p => [{ id: Date.now(), title: newI.title, platform: newI.platform, funnel: newI.funnel, link: newI.link, likes: 0, text: "", date: now }].concat(p));
    setNewI({ title: "", platform: "YouTube", funnel: "Дошкольник", link: "" });
    setShowAdd(false);
  };

  const generate = async (idea, edit) => {
    setGenId(idea.id);
    try { upd(idea.id, { text: await genText(idea, kb, edit) }); setEditText(""); }
    catch (e) { upd(idea.id, { text: "Ошибка: " + e.message }); }
    setGenId(null);
  };

  const copyText = (text) => {
    const done = () => { setCopied(true); setTimeout(() => setCopied(false), 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); } catch (e) {} document.body.removeChild(ta); done();
      });
    } else {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {} document.body.removeChild(ta); done();
    }
  };

  const runAz = async () => {
    if (!az.views || !az.likes) return;
    setAzLoading(true); setAzRes(null);
    const n = x => parseInt((x || "0").replace(/\s/g, "")) || 0;
    try { setAzRes(await analyzePost({ platform: az.platform, topic: az.topic, views: n(az.views), likes: n(az.likes), shares: n(az.shares), comments: n(az.comments) })); }
    catch (e) { setAzRes({ score: 0, verdict: "Ошибка: " + e.message }); }
    setAzLoading(false);
  };

  const sendChat = async () => {
    const q = chatIn.trim();
    if (!q || chatLoad) return;
    const history = msgs.slice(1);
    setMsgs(p => p.concat([{ role: "user", text: q }]));
    setChatIn(""); setChatLoad(true);
    try {
      const answer = await askPolina(q, kb, history);
      setMsgs(p => p.concat([{ role: "assistant", text: answer }]));
    } catch (e) {
      setMsgs(p => p.concat([{ role: "assistant", text: "Ошибка: " + e.message }]));
    }
    setChatLoad(false);
    setTimeout(() => chatEndRef.current && chatEndRef.current.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const addToBank = () => {
    const now = new Date().toISOString().split("T")[0];
    setIdeas(p => [{ id: Date.now(), title: az.topic || "Идея из анализатора", platform: az.platform, funnel: "Дошкольник", link: az.link, likes: azRes ? azRes.score : 0, text: "", date: now }].concat(p));
    setView("bank"); setAzRes(null);
    setAz({ link: "", platform: "YouTube", topic: "", views: "", likes: "", shares: "", comments: "" });
  };

  const sl = azRes ? scoreLevel(azRes.score) : null;

  const inp = function(ex) {
    return Object.assign({ width: "100%", background: C.white, border: "2px solid " + C.border, color: C.ink, borderRadius: 16, padding: "12px 16px", fontSize: 14, fontFamily: FONT, outline: "none", boxSizing: "border-box" }, ex || {});
  };

  const pillStyle = function(active, meta) {
    return { padding: "8px 16px", borderRadius: 20, fontSize: 12, cursor: "pointer", fontFamily: FONT, fontWeight: 800, border: "2px solid " + (active ? meta.c : C.border), background: active ? meta.p : C.cream, color: active ? meta.t : C.mid };
  };

  return (
    <div style={{ minHeight: "100vh", background: C.cream, fontFamily: FONT, color: C.ink }}>

      <div style={{ background: C.white, borderBottom: "2px solid " + C.border, padding: "14px 20px", position: "sticky", top: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: C.ink, letterSpacing: -0.8 }}>Контент-завод</div>
          <button onClick={() => setShowSettings(true)} title="API ключ" style={{ background: hasKey ? C.mintP : C.coralP, border: "2px solid " + (hasKey ? C.mint : C.coral), color: hasKey ? "#2A8A56" : C.coral, width: 30, height: 30, borderRadius: "50%", fontSize: 13, cursor: "pointer", fontWeight: 900, flexShrink: 0 }}>
            {hasKey ? "✓" : "!"}
          </button>
        </div>
        <button onClick={() => fileRef.current.click()} style={{ background: kb ? C.mintP : C.cream, border: "2px solid " + (kb ? C.mint : C.border), color: kb ? SCORE.high.t : C.mid, padding: "7px 14px", borderRadius: 20, fontSize: 12, cursor: "pointer", fontWeight: 800, fontFamily: FONT }}>
          {kb ? "База загружена" : "+ База знаний"}
        </button>
        <input ref={fileRef} type="file" accept=".txt" style={{ display: "none" }} onChange={function(e) { var f = e.target.files[0]; if (!f) return; var r = new FileReader(); r.onload = function(ev) { setKb(ev.target.result); }; r.readAsText(f); }} />
      </div>

      <div style={{ background: C.white, borderBottom: "2px solid " + C.border, display: "flex" }}>
        {[{ k: "bank", l: "Банк идей" }, { k: "analyzer", l: "Анализатор" }].map(function(t) {
          return (
            <button key={t.k} onClick={() => setView(t.k)} style={{ flex: 1, padding: "13px 4px", background: "none", border: "none", borderBottom: view === t.k ? "3px solid " + C.coral : "3px solid transparent", color: view === t.k ? C.coral : C.soft, fontSize: 13, fontWeight: view === t.k ? 900 : 600, cursor: "pointer", fontFamily: FONT }}>
              {t.l}
            </button>
          );
        })}
      </div>

      {view === "card" && sel && (
        <div style={{ padding: 16 }}>
          <button onClick={() => setView("bank")} style={{ background: "none", border: "none", color: C.mid, fontSize: 14, cursor: "pointer", marginBottom: 16, padding: 0, fontFamily: FONT, fontWeight: 700 }}>назад</button>

          <div style={{ background: PM[sel.platform].p, borderRadius: 24, padding: 20, marginBottom: 12 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
              <span style={{ background: C.white, color: PM[sel.platform].t, padding: "4px 14px", borderRadius: 20, fontSize: 11, fontWeight: 800, border: "1.5px solid " + PM[sel.platform].c }}>{sel.platform}</span>
              <span style={{ background: C.white, color: FM[sel.funnel].t, padding: "4px 14px", borderRadius: 20, fontSize: 11, fontWeight: 800, border: "1.5px solid " + FM[sel.funnel].c }}>Воронка: {sel.funnel}</span>
            </div>
            <div style={{ fontSize: 18, fontWeight: 900, lineHeight: 1.4, color: C.ink, marginBottom: 8 }}>{sel.title}</div>
            {sel.link ? <a href={sel.link} target="_blank" rel="noreferrer" style={{ color: C.sky, fontSize: 12, textDecoration: "none", fontWeight: 700, wordBreak: "break-all" }}>{sel.link}</a> : null}
          </div>

          <div style={{ background: C.white, borderRadius: 20, padding: 16, marginBottom: 12, border: "2px solid " + C.border }}>
            <div style={{ fontSize: 10, color: C.soft, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 }}>Площадка</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {PLATFORMS.map(function(p) {
                return <button key={p} onClick={() => upd(sel.id, { platform: p })} style={pillStyle(sel.platform === p, PM[p])}>{p}</button>;
              })}
            </div>
          </div>

          <div style={{ background: C.white, borderRadius: 20, padding: 16, marginBottom: 12, border: "2px solid " + C.border }}>
            <div style={{ fontSize: 10, color: C.soft, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 }}>Воронка (кодовое слово)</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {FUNNELS.map(function(f) {
                var active = sel.funnel === f.name;
                return <button key={f.name} onClick={() => upd(sel.id, { funnel: f.name })} style={pillStyle(active, FM[f.name])}>{f.name}</button>;
              })}
            </div>
          </div>

          <div style={{ background: C.white, borderRadius: 20, padding: 16, border: "2px solid " + C.border }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: C.soft, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase" }}>
                {sel.platform === "Instagram" ? "Карусель" : "Текст публикации"}
              </div>
              <button onClick={() => generate(sel)} disabled={genId === sel.id} style={{ background: genId === sel.id ? C.cream : C.yellow, border: "none", color: genId === sel.id ? C.soft : "#7A4A00", padding: "9px 18px", borderRadius: 20, fontSize: 12, cursor: "pointer", fontWeight: 900, fontFamily: FONT }}>
                {genId === sel.id ? "Генерирую..." : "Сгенерировать"}
              </button>
            </div>
            {sel.text ? (
              sel.platform === "Instagram"
                ? <CarouselView text={sel.text} />
                : <div style={{ background: C.cream, borderRadius: 14, padding: 16, border: "1.5px solid " + C.border }}><Markdown text={sel.text} /></div>
            ) : (
              <div style={{ background: C.cream, borderRadius: 14, padding: 28, textAlign: "center", color: C.soft, fontSize: 13, fontWeight: 700 }}>
                {sel.platform === "Instagram"
                  ? "Нажми Сгенерировать — AI создаст карусель до 10 слайдов с рекомендациями по картинкам"
                  : "Нажми Сгенерировать — AI напишет сценарий для видео с призывом на воронку " + sel.funnel}
              </div>
            )}
            {sel.text && genId !== sel.id ? (
              <div>
                <button onClick={() => copyText(sel.text)} style={{ width: "100%", marginTop: 12, padding: 12, background: copied ? C.mintP : C.cream, border: "2px solid " + (copied ? C.mint : C.border), color: copied ? "#2A8A56" : C.mid, borderRadius: 14, fontSize: 13, cursor: "pointer", fontWeight: 800, fontFamily: FONT }}>
                  {copied ? "Скопировано" : "Скопировать текст"}
                </button>
                <div style={{ fontSize: 10, color: C.soft, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", marginTop: 16, marginBottom: 8 }}>Доработать пост</div>
                <textarea placeholder="Что изменить? Напр: сделай короче, добавь пример, смени хук..." value={editText} onChange={e => setEditText(e.target.value)} style={Object.assign(inp(), { resize: "none", minHeight: 60, marginBottom: 10 })} />
                <button onClick={() => generate(sel, editText)} disabled={!editText.trim()} style={{ width: "100%", padding: 12, background: editText.trim() ? C.coral : C.cream, border: "none", color: editText.trim() ? C.white : C.soft, borderRadius: 14, fontSize: 13, cursor: editText.trim() ? "pointer" : "default", fontWeight: 900, fontFamily: FONT }}>
                  Применить правку и перегенерировать
                </button>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {view === "bank" && (
        <div style={{ padding: 16 }}>
          {showAdd && (
            <div style={{ background: C.white, borderRadius: 24, padding: 20, marginBottom: 18, border: "2px solid " + C.yellow }}>
              <div style={{ fontSize: 16, fontWeight: 900, color: C.ink, marginBottom: 16 }}>Новая идея</div>
              <textarea placeholder="Заголовок / идея..." value={newI.title} onChange={e => setNewI(Object.assign({}, newI, { title: e.target.value }))} style={Object.assign(inp(), { resize: "none", minHeight: 80, marginBottom: 12 })} />
              <input placeholder="Ссылка на референс (необязательно)" value={newI.link} onChange={e => setNewI(Object.assign({}, newI, { link: e.target.value }))} style={Object.assign(inp(), { marginBottom: 14 })} />
              <div style={{ fontSize: 10, color: C.soft, fontWeight: 800, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>Площадка</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
                {PLATFORMS.map(function(p) {
                  return <button key={p} onClick={() => setNewI(Object.assign({}, newI, { platform: p }))} style={pillStyle(newI.platform === p, PM[p])}>{p}</button>;
                })}
              </div>
              <div style={{ fontSize: 10, color: C.soft, fontWeight: 800, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>Воронка</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
                {FUNNELS.map(function(f) {
                  return <button key={f.name} onClick={() => setNewI(Object.assign({}, newI, { funnel: f.name }))} style={pillStyle(newI.funnel === f.name, FM[f.name])}>{f.name}</button>;
                })}
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={addIdea} style={{ flex: 1, background: C.yellow, border: "none", color: "#7A4A00", padding: 13, borderRadius: 16, fontSize: 14, cursor: "pointer", fontWeight: 900, fontFamily: FONT }}>Добавить</button>
                <button onClick={() => setShowAdd(false)} style={{ background: C.cream, border: "2px solid " + C.border, color: C.mid, padding: "13px 18px", borderRadius: 16, fontSize: 14, cursor: "pointer", fontFamily: FONT, fontWeight: 700 }}>Отмена</button>
              </div>
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {ideas.map(function(idea, idx) {
              var pm = PM[idea.platform];
              var fm = FM[idea.funnel];
              var accent = ACCENTS[idx % ACCENTS.length];
              return (
                <div key={idea.id} onClick={() => { setSel(idea); setEditText(""); setView("card"); }} style={{ background: C.white, borderRadius: 24, overflow: "hidden", boxShadow: "0 2px 16px rgba(0,0,0,0.06)", cursor: "pointer", border: "2px solid " + C.border }}>
                  <div style={{ background: accent, padding: "14px 16px 10px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        <span style={{ background: C.white, color: pm.t, padding: "3px 12px", borderRadius: 20, fontSize: 11, fontWeight: 800, border: "1.5px solid " + pm.c }}>{idea.platform}</span>
                        <span style={{ background: C.white, color: fm.t, padding: "3px 12px", borderRadius: 20, fontSize: 11, fontWeight: 800, border: "1.5px solid " + fm.c }}>{idea.funnel}</span>
                      </div>
                      <button onClick={function(e) { e.stopPropagation(); setIdeas(function(p) { return p.map(function(i) { return i.id === idea.id ? Object.assign({}, i, { likes: i.likes + 1 }) : i; }); }); }} style={{ background: idea.likes > 0 ? C.roseP : C.white, border: "1.5px solid " + (idea.likes > 0 ? C.rose : C.border), color: idea.likes > 0 ? "#C44A70" : C.soft, fontSize: 12, cursor: "pointer", padding: "3px 10px", borderRadius: 20, fontWeight: 800, fontFamily: FONT }}>
                        {idea.likes > 0 ? "+" + idea.likes : "+"}
                      </button>
                    </div>
                  </div>
                  <div style={{ padding: "12px 16px 14px" }}>
                    <div style={{ fontSize: 15, fontWeight: 800, lineHeight: 1.4, color: C.ink, marginBottom: 10 }}>{idea.title}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 11, color: C.soft, fontWeight: 700 }}>{idea.date}</div>
                      <div style={{ display: "flex", gap: 8 }}>
                        {idea.text ? <span style={{ fontSize: 11, color: SCORE.high.t, fontWeight: 800, background: C.mintP, padding: "2px 10px", borderRadius: 20 }}>Текст готов</span> : null}
                        {idea.link ? <span style={{ fontSize: 11, color: "#3A8FC7", fontWeight: 800, background: C.skyP, padding: "2px 10px", borderRadius: 20 }}>Ссылка</span> : null}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {ideas.length === 0 && <div style={{ textAlign: "center", color: C.soft, fontSize: 14, padding: "48px 0", fontWeight: 700 }}>Пока нет идей</div>}
        </div>
      )}

      {view === "analyzer" && (
        <div style={{ padding: 16 }}>
          <div style={{ fontSize: 20, fontWeight: 900, color: C.ink, marginBottom: 4 }}>Анализатор виральности</div>
          <div style={{ fontSize: 13, color: C.mid, marginBottom: 20, fontWeight: 600 }}>Введи данные публикации - AI оценит потенциал</div>

          <div style={{ background: C.white, borderRadius: 24, padding: 20, marginBottom: 16, border: "2px solid " + C.border }}>
            <div style={{ fontSize: 10, color: C.soft, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 }}>Площадка</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
              {PLATFORMS.map(function(p) {
                return <button key={p} onClick={() => setAz(Object.assign({}, az, { platform: p }))} style={pillStyle(az.platform === p, PM[p])}>{p}</button>;
              })}
            </div>
            <div style={{ fontSize: 10, color: C.soft, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Ссылка</div>
            <input placeholder="https://..." value={az.link} onChange={e => setAz(Object.assign({}, az, { link: e.target.value }))} style={Object.assign(inp(), { marginBottom: 14 })} />
            <div style={{ fontSize: 10, color: C.soft, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Тема / заголовок</div>
            <input placeholder="О чём публикация..." value={az.topic} onChange={e => setAz(Object.assign({}, az, { topic: e.target.value }))} style={Object.assign(inp(), { marginBottom: 20 })} />
            <div style={{ fontSize: 10, color: C.soft, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 }}>Метрики</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
              {[{ k: "views", l: "Просмотры", bg: C.skyP, tc: "#3A8FC7" }, { k: "likes", l: "Лайки", bg: C.roseP, tc: "#C44A70" }, { k: "shares", l: "Пересылы x3", bg: C.mintP, tc: "#2A8A56" }, { k: "comments", l: "Комментарии x2", bg: C.lavP, tc: "#5A42B8" }].map(function(m) {
                return (
                  <div key={m.k} style={{ background: m.bg, borderRadius: 16, padding: 12 }}>
                    <div style={{ fontSize: 10, color: m.tc, fontWeight: 800, marginBottom: 6 }}>{m.l}</div>
                    <input placeholder="0" value={az[m.k]} onChange={e => setAz(Object.assign({}, az, { [m.k]: e.target.value }))} style={{ width: "100%", background: C.white, border: "2px solid " + C.border, color: C.ink, borderRadius: 12, padding: "10px 12px", fontSize: 18, fontFamily: FONT, fontWeight: 900, outline: "none", boxSizing: "border-box" }} />
                  </div>
                );
              })}
            </div>
            <button onClick={runAz} disabled={azLoading || !az.views || !az.likes} style={{ width: "100%", padding: 16, background: azLoading ? C.cream : C.coral, border: "none", color: azLoading ? C.soft : C.white, borderRadius: 18, fontSize: 15, cursor: azLoading ? "default" : "pointer", fontWeight: 900, fontFamily: FONT }}>
              {azLoading ? "Анализирую..." : "Запустить анализ"}
            </button>
          </div>

          {azRes && sl && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ background: sl.p, borderRadius: 24, padding: 24, display: "flex", alignItems: "center", gap: 20 }}>
                <CircleScore score={azRes.score} size={96} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "inline-block", background: C.white, color: sl.t, padding: "4px 14px", borderRadius: 20, fontSize: 11, fontWeight: 900, marginBottom: 10, border: "1.5px solid " + sl.c }}>{sl.label}</div>
                  <div style={{ fontSize: 15, color: C.ink, lineHeight: 1.5, fontWeight: 700 }}>{azRes.verdict}</div>
                </div>
              </div>
              {[
                { title: "Аудитория", text: azRes.audience_reason, badge: azRes.audience_fit },
                { title: "Почему такая виральность", text: azRes.viral_reason },
                { title: "Как адаптировать", text: azRes.recommendation },
                { title: "Риски", text: azRes.risks },
              ].filter(function(d) { return d.text; }).map(function(d, i) {
                return (
                  <div key={i} style={{ background: C.white, borderRadius: 20, padding: 18, border: "2px solid " + C.border }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <div style={{ fontSize: 13, fontWeight: 900, color: C.ink }}>{d.title}</div>
                      {d.badge ? <span style={{ fontSize: 10, padding: "3px 12px", borderRadius: 20, fontWeight: 800, background: d.badge === "подходит" ? C.mintP : d.badge === "частично" ? C.yellowP : C.coralP, color: d.badge === "подходит" ? "#2A8A56" : d.badge === "частично" ? "#C4900A" : "#C44A2A" }}>{d.badge}</span> : null}
                    </div>
                    <div style={{ fontSize: 14, color: C.mid, lineHeight: 1.6, fontWeight: 600 }}>{d.text}</div>
                  </div>
                );
              })}
              <button onClick={addToBank} style={{ width: "100%", padding: 16, background: C.mint, border: "none", color: C.white, borderRadius: 18, fontSize: 15, cursor: "pointer", fontWeight: 900, fontFamily: FONT }}>Добавить в банк идей</button>
            </div>
          )}
        </div>
      )}

      <div style={{ position: "fixed", bottom: 28, right: 20, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
        <button onClick={() => setChatOpen(true)} style={{ width: 54, height: 54, borderRadius: "50%", padding: 0, border: "3px solid " + C.rose, cursor: "pointer", boxShadow: "0 6px 20px rgba(242,143,173,0.5)", overflow: "hidden", background: "none" }}><img src={POLINA_AVATAR} alt="Полина" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></button>
        {view === "bank" && (
          <button onClick={() => setShowAdd(!showAdd)} style={{ width: 54, height: 54, borderRadius: "50%", background: C.yellow, border: "3px solid " + C.white, color: "#7A4A00", fontSize: 26, cursor: "pointer", boxShadow: "0 6px 20px rgba(249,199,79,0.5)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900 }}>+</button>
        )}
      </div>


      {showSettings && (
        <div style={{ position: "fixed", inset: 0, zIndex: 400, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div style={{ background: C.white, borderRadius: 24, padding: 24, width: "100%", maxWidth: 380 }}>
            <div style={{ fontSize: 18, fontWeight: 900, color: C.ink, marginBottom: 8 }}>API ключ Anthropic</div>
            <div style={{ fontSize: 13, color: C.mid, fontWeight: 600, marginBottom: 16, lineHeight: 1.5 }}>
              Получите на console.anthropic.com/settings/keys. Хранится в вашем браузере.
            </div>
            <input
              type="password"
              placeholder="sk-ant-..."
              value={apiKeyInput}
              onChange={e => saveKey(e.target.value)}
              style={{ width: "100%", background: C.cream, border: "2px solid " + C.border, color: C.ink, borderRadius: 14, padding: "12px 16px", fontSize: 14, fontFamily: FONT, outline: "none", boxSizing: "border-box", marginBottom: 16 }}
            />
            <button onClick={() => setShowSettings(false)} style={{ width: "100%", padding: 13, background: hasKey ? C.mint : C.coral, border: "none", color: C.white, borderRadius: 14, fontSize: 14, cursor: "pointer", fontWeight: 900, fontFamily: FONT }}>
              {hasKey ? "Сохранено, закрыть" : "Закрыть"}
            </button>
          </div>
        </div>
      )}

      {chatOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 300, background: C.cream, display: "flex", flexDirection: "column" }}>
          <div style={{ background: C.white, borderBottom: "2px solid " + C.border, padding: "14px 20px", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 46, height: 46, borderRadius: "50%", border: "3px solid " + C.rose, flexShrink: 0, overflow: "hidden" }}><img src={POLINA_AVATAR} alt="Полина" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 900, color: C.ink }}>Полина</div>
              <div style={{ fontSize: 12, color: C.soft, fontWeight: 700 }}>{kb ? "База знаний загружена" : "Эксперт по детскому образованию"}</div>
            </div>
            <button onClick={() => setChatOpen(false)} style={{ marginLeft: "auto", background: C.cream, border: "2px solid " + C.border, color: C.mid, fontSize: 13, cursor: "pointer", padding: "8px 16px", borderRadius: 20, fontWeight: 800, fontFamily: FONT }}>Закрыть</button>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
            {msgs.map(function(msg, i) {
              return (
                <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start", alignItems: "flex-end", gap: 10 }}>
                  {msg.role === "assistant" && (
                    <div style={{ width: 32, height: 32, borderRadius: "50%", border: "2px solid " + C.rose, flexShrink: 0, overflow: "hidden" }}><img src={POLINA_AVATAR} alt="Полина" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div>
                  )}
                  <div style={{ maxWidth: msg.role === "user" ? "72%" : "82%", background: msg.role === "user" ? C.coral : C.white, color: msg.role === "user" ? C.white : C.ink, padding: "14px 18px", borderRadius: msg.role === "user" ? "20px 20px 4px 20px" : "20px 20px 20px 4px", fontSize: 14, lineHeight: 1.65, fontWeight: 600, fontFamily: FONT, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: msg.role === "user" ? "none" : "2px solid " + C.border }}>
                    {msg.role === "assistant" ? <Markdown text={msg.text} /> : msg.text}
                  </div>
                </div>
              );
            })}
            {chatLoad && (
              <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", border: "2px solid " + C.rose, flexShrink: 0, overflow: "hidden" }}><img src={POLINA_AVATAR} alt="Полина" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div>
                <div style={{ background: C.white, padding: "14px 18px", borderRadius: "20px 20px 20px 4px", border: "2px solid " + C.border }}>
                  <div style={{ display: "flex", gap: 5 }}>
                    {[0, 1, 2].map(function(d) { return <div key={d} style={{ width: 7, height: 7, borderRadius: "50%", background: C.rose, animation: "bop 1.2s infinite", animationDelay: (d * 0.2) + "s" }} />; })}
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <div style={{ background: C.white, borderTop: "2px solid " + C.border, padding: "12px 16px", display: "flex", gap: 10, alignItems: "flex-end" }}>
            <textarea placeholder="Задай вопрос Полине..." value={chatIn} onChange={e => setChatIn(e.target.value)} onKeyDown={function(e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendChat(); } }} rows={1} style={{ flex: 1, background: C.cream, border: "2px solid " + C.border, color: C.ink, borderRadius: 18, padding: "12px 16px", fontSize: 14, fontFamily: FONT, outline: "none", resize: "none", lineHeight: 1.5 }} />
            <button onClick={sendChat} disabled={chatLoad || !chatIn.trim()} style={{ width: 48, height: 48, borderRadius: "50%", flexShrink: 0, background: chatIn.trim() ? C.coral : C.cream, border: "2px solid " + (chatIn.trim() ? C.coral : C.border), color: chatIn.trim() ? C.white : C.soft, fontSize: 20, cursor: chatIn.trim() ? "pointer" : "default", display: "flex", alignItems: "center", justifyContent: "center" }}>&#8594;</button>
          </div>
          <style dangerouslySetInnerHTML={{ __html: "@keyframes bop{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-7px)}}" }} />
        </div>
      )}
    </div>
  );
}
