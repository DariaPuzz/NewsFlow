import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Компонент-обертка для защиты приватных маршрутов от неавторизованных пользователей.
 * Проверяет статус аутентификации и либо отображает защищенный контент, либо перенаправляет на страницу входа.
 * @param {Object} props - Свойства компонента.
 * @param {React.ReactNode} props.children - Дочерние компоненты (защищенные страницы), которые нужно отрендерить при успешной авторизации.
 * @returns {React.ReactNode} Защищенный контент, индикатор загрузки или компонент перенаправления.
 */
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading)
    return (
      <div className="loader">
        <span />
      </div>
    );
  return user ? children : <Navigate to="/login" replace />;
}
