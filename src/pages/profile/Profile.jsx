import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useUserData } from "../../context/UserDataContext";
import { useNavigate } from "react-router-dom";
import NewsCard from "../../components/newscard/NewsCard";
import "./Profile.css";
import Footer from "../../components/footer/Footer";

const TABS = [
  {
    key: "fav",
    label: "Favorites",
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          <path d="M12 21C10.22 21 8.47991 20.4722 6.99987 19.4832C5.51983 18.4943 4.36628 17.0887 3.68509 15.4442C3.0039 13.7996 2.82567 11.99 3.17294 10.2442C3.5202 8.49836 4.37737 6.89472 5.63604 5.63604C6.89472 4.37737 8.49836 3.5202 10.2442 3.17294C11.99 2.82567 13.7996 3.0039 15.4442 3.68509C17.0887 4.36628 18.4943 5.51983 19.4832 6.99987C20.4722 8.47991 21 10.22 21 12C21 14.387 20.0518 16.6761 18.364 18.364C16.6761 20.0518 14.387 21 12 21ZM12 4.5C10.5166 4.5 9.0666 4.93987 7.83323 5.76398C6.59986 6.58809 5.63856 7.75943 5.07091 9.12988C4.50325 10.5003 4.35473 12.0083 4.64411 13.4632C4.9335 14.918 5.64781 16.2544 6.6967 17.3033C7.7456 18.3522 9.08197 19.0665 10.5368 19.3559C11.9917 19.6453 13.4997 19.4968 14.8701 18.9291C16.2406 18.3614 17.4119 17.4001 18.236 16.1668C19.0601 14.9334 19.5 13.4834 19.5 12C19.5 10.0109 18.7098 8.10323 17.3033 6.6967C15.8968 5.29018 13.9891 4.5 12 4.5Z"></path>
          <path d="M15 12.75H12C11.8019 12.7474 11.6126 12.6676 11.4725 12.5275C11.3324 12.3874 11.2526 12.1981 11.25 12V7C11.25 6.80109 11.329 6.61032 11.4697 6.46967C11.6103 6.32902 11.8011 6.25 12 6.25C12.1989 6.25 12.3897 6.32902 12.5303 6.46967C12.671 6.61032 12.75 6.80109 12.75 7V11.25H15C15.1989 11.25 15.3897 11.329 15.5303 11.4697C15.671 11.6103 15.75 11.8011 15.75 12C15.75 12.1989 15.671 12.3897 15.5303 12.5303C15.3897 12.671 15.1989 12.75 15 12.75Z"></path>
        </g>
      </svg>
    ),
  },
  {
    key: "hist",
    label: "History",
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          <path d="M12 19.7501C11.8012 19.7499 11.6105 19.6708 11.47 19.5301L4.70001 12.7401C3.78387 11.8054 3.27072 10.5488 3.27072 9.24006C3.27072 7.9313 3.78387 6.6747 4.70001 5.74006C5.6283 4.81186 6.88727 4.29042 8.20001 4.29042C9.51274 4.29042 10.7717 4.81186 11.7 5.74006L12 6.00006L12.28 5.72006C12.739 5.25606 13.2857 4.88801 13.8883 4.63736C14.4909 4.3867 15.1374 4.25845 15.79 4.26006C16.442 4.25714 17.088 4.38382 17.6906 4.63274C18.2931 4.88167 18.8402 5.24786 19.3 5.71006C20.2161 6.6447 20.7293 7.9013 20.7293 9.21006C20.7293 10.5188 20.2161 11.7754 19.3 12.7101L12.53 19.5001C12.463 19.5752 12.3815 19.636 12.2904 19.679C12.1994 19.7219 12.1006 19.7461 12 19.7501ZM8.21001 5.75006C7.75584 5.74675 7.30551 5.83342 6.885 6.00505C6.4645 6.17669 6.08215 6.42989 5.76001 6.75006C5.11088 7.40221 4.74646 8.28491 4.74646 9.20506C4.74646 10.1252 5.11088 11.0079 5.76001 11.6601L12 17.9401L18.23 11.6801C18.5526 11.3578 18.8086 10.9751 18.9832 10.5538C19.1578 10.1326 19.2477 9.68107 19.2477 9.22506C19.2477 8.76905 19.1578 8.31752 18.9832 7.89627C18.8086 7.47503 18.5526 7.09233 18.23 6.77006C17.9104 6.44929 17.5299 6.1956 17.1109 6.02387C16.6919 5.85215 16.2428 5.76586 15.79 5.77006C15.3358 5.76675 14.8855 5.85342 14.465 6.02505C14.0445 6.19669 13.6621 6.44989 13.34 6.77006L12.53 7.58006C12.3869 7.71581 12.1972 7.79149 12 7.79149C11.8028 7.79149 11.6131 7.71581 11.47 7.58006L10.66 6.77006C10.3395 6.44628 9.95791 6.18939 9.53733 6.01429C9.11675 5.83919 8.66558 5.74937 8.21001 5.75006Z"></path>
        </g>
      </svg>
    ),
  },
];

export default function Profile() {
  const { user, logout } = useAuth();
  const { history, favorites } = useUserData();
  const navigate = useNavigate();
  const [tab, setTab] = useState("fav");

  const initial = (user?.email || "?")[0].toUpperCase();

  const uniqueDays = new Set(
    history
      .filter((a) => a.publishedAt)
      .map((a) => new Date(a.publishedAt).toDateString()),
  ).size;

  const list = tab === "fav" ? favorites : history;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <main className="fade-in">
        <div className="container">
          <section className="profile-head">
            <div className="flex-between g-1-5">
              <div className="avatar">{initial}</div>
              <div className="flex-between-col">
                <span className="greeting">
                  Hello,{" "}
                  <span className="gradient-text">
                    {user?.email?.split("@")[0]}
                  </span>
                  !
                </span>
                <p>{user?.email}</p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleLogout}
            >
              Logout
            </button>
          </section>

          <section className="stats">
            <div className="card stat">
              <span className="stat-value">{history.length}</span>
              <span className="stat-label">Read</span>
            </div>
            <div className="card stat">
              <span className="stat-value">{favorites.length}</span>
              <span className="stat-label">Favorites</span>
            </div>
            <div className="card stat">
              <span className="stat-value">{uniqueDays}</span>
              <span className="stat-label">Days active</span>
            </div>
            <div className="card stat">
              <span className="stat-value">
                {history.length + favorites.length}
              </span>
              <span className="stat-label">Total interactions</span>
            </div>
          </section>

          <section className="tabs">
            {TABS.map((t) => (
              <button
                key={t.key}
                className={`tab ${tab === t.key ? "active" : ""}`}
                onClick={() => setTab(t.key)}
              >
                <div className="svg-container">{t.icon}</div>
                {t.label} ({t.key === "fav" ? favorites.length : history.length}
                )
              </button>
            ))}
          </section>

          {list.length === 0 ? (
            <div className="card empty">
              <p>Nothing here yet. Open the feed and start reading ✨</p>
            </div>
          ) : (
            <div className="grid">
              {list.map((a) => {
                if (!a.id) return null;

                return <NewsCard key={`${tab}-${a.id}`} article={a} />;
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
