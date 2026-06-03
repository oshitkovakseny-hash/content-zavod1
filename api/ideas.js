import { kv } from "@vercel/kv";

// Общий банк идей хранится в Vercel KV под одним ключом.
// Любой пользователь, открывший приложение по ссылке, читает один и тот же список.
const KEY = "cz_ideas";

// Стартовый набор идей — показывается, пока в хранилище ещё ничего не сохранено.
const INIT = [
  { id: 1, title: "Как развить усидчивость у ребёнка 5-7 лет", platform: "YouTube", funnel: "Дошкольник", link: "https://youtube.com", likes: 3, text: "", date: "2024-01-15" },
  { id: 2, title: "5 книг, которые изменят подход к воспитанию", platform: "Instagram", funnel: "Родитель", link: "", likes: 5, text: "", date: "2024-01-16" },
  { id: 3, title: "Что делать, когда ребёнок устроил истерику в магазине", platform: "Instagram", funnel: "Кризис", link: "", likes: 7, text: "", date: "2024-01-14" },
];

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, PUT, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  try {
    if (req.method === "GET") {
      const ideas = await kv.get(KEY);
      return res.status(200).json({ ideas: Array.isArray(ideas) ? ideas : INIT });
    }

    if (req.method === "PUT") {
      let body = req.body;
      if (typeof body === "string") {
        try { body = JSON.parse(body); } catch (e) { body = {}; }
      }
      const ideas = body && body.ideas;
      if (!Array.isArray(ideas)) {
        return res.status(400).json({ error: "Ожидается массив ideas" });
      }
      await kv.set(KEY, ideas);
      return res.status(200).json({ ok: true, count: ideas.length });
    }

    res.setHeader("Allow", "GET, PUT, OPTIONS");
    return res.status(405).json({ error: "Метод не поддерживается" });
  } catch (e) {
    // Если KV не настроен (нет переменных окружения) — сообщаем об этом,
    // фронтенд продолжит работать в локальном режиме.
    return res.status(500).json({ error: e.message || "Ошибка хранилища" });
  }
}
