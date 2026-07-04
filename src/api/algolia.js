const HN_BASE = "https://hn.algolia.com/api/v1";

const TAG_MAP = {
  all: "story",
  ask: "ask_hn",
  show: "show_hn",
  jobs: "job",
  launches: "launch_hn",
};

/**
 * Проверяет, находится ли дата в пределах текущего года.
 * @param {string} dateString - Строка даты в формате ISO или другом поддерживаемом Date.parse().
 * @returns {boolean} true, если дата внутри текущего года, иначе false.
 */
function isWithinCurrentYear(dateString) {
  if (!dateString) return false;
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return false;
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  return date >= startOfYear && date <= now;
}

/**
 * Проверяет, является ли указанная дата сегодняшним днём.
 * @param {string} dateString - Строка даты в формате ISO или другом поддерживаемом Date.parse().
 * @returns {boolean} true, если дата совпадает с текущим днём, иначе false.
 */
function isToday(dateString) {
  if (!dateString) return false;
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return false;
  const now = new Date();
  return (
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()
  );
}

/**
 * Нормализует сырой объект ответа Hacker News API в единый формат статьи приложения.
 * Приводит ID к строке, формирует описание, контент, URL картинки и другие поля.
 * @param {Object} item - Сырой объект новости из Algolia/HN API.
 * @param {number|string} [item.id] - Числовой ID новости (из эндпоинта /items/).
 * @param {string} [item.objectID] - Строковый ID новости (из поисковых запросов).
 * @param {string} [item.title] - Заголовок новости.
 * @param {string} [item.story_text] - HTML-текст поста (для self-post).
 * @param {string} [item.comment_text] - Текст комментария.
 * @param {string} [item.author] - Имя автора.
 * @param {string} [item.url] - Внешняя ссылка на источник.
 * @param {string} [item.created_at] - Дата создания в формате ISO.
 * @param {string[]} [item.tags] - Массив тегов новости.
 * @param {number} [item.points] - Количество очков.
 * @param {number} [item.num_comments] - Количество комментариев.
 * @returns {Object} Нормализованный объект статьи.
 * @returns {string} returns.id - Уникальный идентификатор статьи (строка).
 * @returns {string} returns.title - Заголовок статьи.
 * @returns {string} returns.description - Краткое описание или имя автора.
 * @returns {string} returns.content - Очищенный текст контента или ссылка на источник.
 * @returns {string} returns.url - Ссылка на оригинал или страницу HN.
 * @returns {string} returns.image - URL обложки через Picsum.
 * @returns {string} returns.source - Имя автора или источника.
 * @returns {string} returns.date - Исходная дата создания.
 * @returns {string} returns.publishedAt - Дата публикации для отображения.
 * @returns {string} returns.category - Категория/тег новости.
 * @returns {number} returns.points - Количество очков.
 * @returns {number} returns.comments - Количество комментариев.
 * @returns {Object} returns.raw - Оригинальный сырой объект из API.
 */
function normalize(item) {
  const rawDate = item.created_at || new Date().toISOString();
  const itemId = item.id || item.objectID;

  return {
    id: String(itemId),
    title: item.title || "No title",
    description:
      item.story_text || item.comment_text || item.author
        ? `Автор: ${item.author}`
        : "",
    content: item.story_text
      ? item.story_text.replace(/<[^>]*>/g, "")
      : item.url
        ? `Full text: ${item.url}`
        : "No preview available. Read more in the source.",
    url: item.url || `https://news.ycombinator.com/item?id=${itemId}`,
    image: `https://picsum.photos/seed/${itemId}_${rawDate}/800/450`,
    source: item.author || "Hacker News",
    date: rawDate,
    publishedAt: rawDate,
    category: item.tags?.[0] || "story",
    points: item.points || 0,
    comments: item.num_comments || 0,
    raw: item,
  };
}

/**
 * Получает ленту новостей с фильтрацией по категории, поисковому запросу и дате.
 * Автоматически подгружает дополнительные страницы, пока не наберёт нужное количество результатов.
 * @param {Object} [options={}] - Параметры запроса.
 * @param {string} [options.category="all"] - Тег категории для фильтрации (all, ask, show, jobs, launches).
 * @param {string} [options.query=""] - Поисковый запрос для фильтрации новостей.
 * @param {number} [options.limit=20] - Максимальное количество возвращаемых статей.
 * @param {number} [options.page=0] - Начальная страница пагинации Algolia.
 * @param {boolean} [options.onlyToday=false] - Если true, возвращаются только новости за сегодня.
 * @returns {Promise<Object[]>} Массив нормализованных объектов статей. Возвращает пустой массив при ошибке.
 */
export async function fetchFeed({
  category = "all",
  query = "",
  limit = 20,
  page = 0,
  onlyToday = false,
} = {}) {
  try {
    const tag = TAG_MAP[category] || "story";
    let allHits = [];
    let currentPage = page;
    const maxPages = 5;
    const perPage = Math.min(limit, 100);

    const endpoint = onlyToday ? "search_by_date" : "search";

    while (allHits.length < limit && currentPage < page + maxPages) {
      const params = new URLSearchParams({
        tags: tag,
        hitsPerPage: String(perPage),
        page: String(currentPage),
      });

      if (query) params.set("query", query);

      const res = await fetch(`${HN_BASE}/${endpoint}?${params}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      let hits = data.hits || [];

      if (hits.length === 0) break;

      hits = hits.filter((item) => isWithinCurrentYear(item.created_at));

      if (onlyToday) {
        hits = hits.filter((item) => isToday(item.created_at));
      }

      allHits = [...allHits, ...hits];
      currentPage++;
    }

    return allHits.slice(0, limit).map(normalize);
  } catch (err) {
    console.warn("HN API failed:", err.message);
    return [];
  }
}

/**
 * Получает полную информацию об одной новости по её ID.
 * Использует эндпоинт /items/, который возвращает детальную информацию без поиска.
 * @param {string|number} id - Уникальный идентификатор новости в Hacker News.
 * @returns {Promise<Object|null>} Нормализованный объект статьи или null, если новость не найдена или произошла ошибка.
 */
export async function fetchById(id) {
  try {
    const res = await fetch(`${HN_BASE}/items/${id}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data || !data.title) return null;
    return normalize(data);
  } catch (err) {
    console.warn("fetchById failed:", err.message);
    return null;
  }
}

/**
 * Находит похожие новости на основе ключевых слов из заголовка указанной статьи.
 * Извлекает до 3 слов длиной более 4 символов и выполняет поисковый запрос.
 * Исключает саму исходную статью из результатов.
 * @param {Object} article - Объект статьи, для которой ищутся похожие. Должен содержать поле title.
 * @param {string} article.title - Заголовок исходной статьи для генерации поискового запроса.
 * @param {string} article.id - ID исходной статьи для исключения из результатов.
 * @param {number} [limit=8] - Максимальное количество возвращаемых похожих статей.
 * @returns {Promise<Object[]>} Массив нормализованных объектов похожих статей. Возвращает пустой массив при ошибке.
 */
export async function fetchSimilar(article, limit = 8) {
  try {
    const words = (article.title || "")
      .toLowerCase()
      .replace(/[^a-zа-я0-9\s]/gi, " ")
      .split(/\s+/)
      .filter((w) => w.length > 4)
      .slice(0, 3)
      .join(" ");

    const res = await fetch(
      `${HN_BASE}/search?${new URLSearchParams({
        query: words || article.title.slice(0, 30),
        tags: "story",
        hitsPerPage: String(limit + 3),
      })}`,
    );
    const data = await res.json();
    return (data.hits || [])
      .filter((h) => String(h.objectID) !== String(article.id))
      .slice(0, limit)
      .map(normalize);
  } catch {
    return [];
  }
}