import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "./AuthContext";

const Ctx = createContext(null);
const LS_KEY = "newsflow_guest";

/**
 * Провайдер контекста пользовательских данных.
 * Управляет историей просмотров и избранными статьями, синхронизируя их с Firebase для авторизованных пользователей
 * или с LocalStorage для гостей.
 * @param {Object} props - Свойства компонента.
 * @param {React.ReactNode} props.children - Дочерние компоненты, которым нужен доступ к данным пользователя.
 * @returns {React.ReactNode} Провайдер контекста с методами управления данными.
 */
export function UserDataProvider({ children }) {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setHistory([]);
    setFavorites([]);
    setLoading(true);

    if (!user) {
      try {
        const raw = localStorage.getItem(LS_KEY);
        const g = raw ? JSON.parse(raw) : {};
        setHistory((g.history || []).filter((a) => a && a.id));
        setFavorites((g.favorites || []).filter((a) => a && a.id));
      } catch (e) {
        console.error("LS error:", e);
      }
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const ref = doc(db, "users", user.uid);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          const data = snap.data();
          const cleanHistory = (data.history || []).filter((a) => a && a.id);
          const cleanFavs = (data.favorites || []).filter((a) => a && a.id);

          setHistory(cleanHistory);
          setFavorites(cleanFavs);

          if (
            cleanHistory.length !== (data.history?.length || 0) ||
            cleanFavs.length !== (data.favorites?.length || 0)
          ) {
            await setDoc(
              ref,
              { history: cleanHistory, favorites: cleanFavs },
              { merge: true },
            );
          }
        } else {
          await setDoc(
            ref,
            { history: [], favorites: [], email: user.email },
            { merge: true },
          );
        }
      } catch (err) {
        console.error("Firebase load failed:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  /**
   * Сохраняет данные (историю или избранное) в Firebase или LocalStorage в зависимости от статуса входа.
   * @param {string} field - Название поля для сохранения ('history' или 'favorites').
   * @param {Array} value - Массив объектов для сохранения.
   */
  const persist = useCallback(
    async (field, value) => {
      if (!user) {
        try {
          const raw = localStorage.getItem(LS_KEY);
          const g = raw ? JSON.parse(raw) : {};
          g[field] = value;
          localStorage.setItem(LS_KEY, JSON.stringify(g));
        } catch (e) {
          console.error("LS save error:", e);
        }
        return;
      }

      try {
        const ref = doc(db, "users", user.uid);
        await setDoc(ref, { [field]: value }, { merge: true });
      } catch (err) {
        console.error(`Failed to persist ${field}:`, err);
      }
    },
    [user],
  );

  /**
   * Добавляет статью в историю просмотров.
   * @param {Object} article - Объект статьи для добавления.
   */
  const addHistory = (article) => {
    if (!article?.id || article.id === "undefined") return;

    setHistory((prev) => {
      const next = [
        article,
        ...prev.filter((a) => String(a.id) !== String(article.id)),
      ].slice(0, 50);
      persist("history", next);
      return next;
    });
  };

  /**
   * Переключает статус статьи в избранном (добавляет или удаляет).
   * @param {Object} article - Объект статьи для переключения.
   */
  const toggleFavorite = (article) => {
    if (!article?.id || article.id === "undefined") return;

    setFavorites((prev) => {
      const exists = prev.some((a) => String(a.id) === String(article.id));
      const next = exists
        ? prev.filter((a) => String(a.id) !== String(article.id))
        : [article, ...prev.filter((a) => String(a.id) !== String(article.id))];

      persist("favorites", next);
      return next;
    });
  };

  /**
   * Проверяет, находится ли статья с указанным ID в списке избранных.
   * @param {string|number} id - ID проверяемой статьи.
   * @returns {boolean} true, если статья в избранном, иначе false.
   */
  const isFavorite = (id) => {
    if (!id) return false;
    return favorites.some((a) => String(a.id) === String(id));
  };

  return (
    <Ctx.Provider
      value={{
        history,
        favorites,
        addHistory,
        toggleFavorite,
        isFavorite,
        loading,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

/**
 * Хук для доступа к данным пользователя (история, избранное) и методам их изменения.
 * @returns {Object} Объект с состоянием (history, favorites, loading) и методами (addHistory, toggleFavorite, isFavorite).
 */
export const useUserData = () => useContext(Ctx);
