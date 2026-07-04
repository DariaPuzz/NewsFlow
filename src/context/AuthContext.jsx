import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../firebase";

const AuthCtx = createContext(null);

/**
 * Провайдер контекста аутентификации.
 * Управляет состоянием входа пользователя, предоставляет методы для регистрации, входа и выхода.
 * Автоматически отслеживает изменения состояния аутентификации через Firebase.
 * @param {Object} props - Свойства компонента.
 * @param {React.ReactNode} props.children - Дочерние компоненты, которые должны иметь доступ к состоянию аутентификации.
 * @returns {React.ReactNode} Провайдер контекста с методами и состоянием аутентификации.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(
    () =>
      onAuthStateChanged(auth, (u) => {
        setUser(u);
        setLoading(false);
      }),
    [],
  );

  /**
   * Регистрирует нового пользователя по email и паролю.
   * @param {string} email - Адрес электронной почты нового пользователя.
   * @param {string} password - Пароль для аккаунта.
   * @returns {Promise<UserCredential>} Промис с данными созданного пользователя.
   */
  const register = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);

  /**
   * Выполняет вход существующего пользователя по email и паролю.
   * @param {string} email - Адрес электронной почты пользователя.
   * @param {string} password - Пароль от аккаунта.
   * @returns {Promise<UserCredential>} Промис с данными вошедшего пользователя.
   */
  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  /**
   * Выполняет выход текущего пользователя из системы.
   * @returns {Promise<void>} Промис, разрешающийся после успешного выхода.
   */
  const logout = () => signOut(auth);

  return (
    <AuthCtx.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

/**
 * Хук для доступа к данным и методам аутентификации из контекста.
 * @returns {Object} Объект с состоянием (user, loading) и методами (register, login, logout).
 */
export const useAuth = () => useContext(AuthCtx);
