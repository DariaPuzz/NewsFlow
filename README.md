# NewsFlow

Веб-приложение для чтения новостей с Hacker News.

---

## Функционал

- Лента новостей
- Поиск по новостям
- Фильтрация по категориям
- Страница новости
- Избранное и история просмотров
- Похожие новости
- Профиль со статистикой
- Адаптивная вёрстка

---

## Технологии

- React 19
- React Router v7
- Swiper 12
- Vite
- CSS Variables
- Hacker News Algolia API
- Firebase Auth
- localStorage

---

## Установка и запуск

```bash
git clone <url>
cd newsflow
npm install
npm run dev


src/
├── api/
│   └── algolia.js              # Запросы к Hacker News API
├── components/
│   ├── footer/                 # Подвал
│   ├── navbar/                 # Навигация
│   ├── newscard/               # Карточка новости
│   ├── swiper/                 # Карусель похожих новостей
│   └── ProtectedRoute.jsx      # Защита маршрутов
├── context/
│   ├── AuthContext.jsx         # Аутентификация
│   └── UserDataContext.jsx     # Избранное, история, статистика
├── pages/
│   ├── about/                  # О проекте
│   ├── contacts/               # Контакты
│   ├── details/                # Страница новости
│   ├── feed/                   # Лента новостей
│   ├── home/                   # Главная страница
│   ├── login/                  # Вход
│   └── profile/                # Профиль пользователя
├── styles/
│   ├── base.css                # Базовые стили
│   └── variables.css           # CSS-переменные
├── App.jsx
├── firebase.js                 # Конфигурация Firebase
├── main.jsx
├── .env                        # Переменные окружения
├── index.html
├── package.json
├── vite.config.js
└── README.md