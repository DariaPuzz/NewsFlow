import { useEffect, useState } from "react";
import { fetchFeed } from "../../api/algolia";
import NewsCard from "../../components/newscard/NewsCard";
import Footer from "../../components/footer/Footer";
import { Navigate, useNavigate } from "react-router-dom";
import "./Feed.css";

const CATEGORIES = [
  {
    key: "all",
    label: "Popular",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          <path
            d="M12 3C10.22 3 8.47991 3.52784 6.99987 4.51677C5.51983 5.50571 4.36628 6.91131 3.68509 8.55585C3.0039 10.2004 2.82567 12.01 3.17294 13.7558C3.5202 15.5016 4.37737 17.1053 5.63604 18.364C6.89472 19.6226 8.49836 20.4798 10.2442 20.8271C11.99 21.1743 13.7996 20.9961 15.4442 20.3149C17.0887 19.6337 18.4943 18.4802 19.4832 17.0001C20.4722 15.5201 21 13.78 21 12C21 9.61305 20.0518 7.32387 18.364 5.63604C16.6761 3.94821 14.387 3 12 3ZM19.46 11.25H16.7C16.3507 8.84101 15.332 6.57849 13.76 4.72C15.2678 5.08729 16.625 5.91204 17.6455 7.08115C18.666 8.25025 19.2998 9.70644 19.46 11.25ZM8.81 12.75H15.19C14.7281 15.1188 13.6247 17.3153 12 19.1C10.3753 17.3153 9.2719 15.1188 8.81 12.75ZM8.81 11.25C9.2719 8.88119 10.3753 6.68468 12 4.9C13.6247 6.68468 14.7281 8.88119 15.19 11.25H8.81ZM10.24 4.72C8.66798 6.57849 7.64932 8.84101 7.3 11.25H4.54C4.70021 9.70644 5.33403 8.25025 6.35454 7.08115C7.37504 5.91204 8.73225 5.08729 10.24 4.72ZM4.54 12.72H7.3C7.64932 15.129 8.66798 17.3915 10.24 19.25C8.73666 18.8845 7.38264 18.0642 6.36258 16.901C5.34251 15.7377 4.70606 14.2882 4.54 12.75V12.72ZM13.76 19.25C15.332 17.3915 16.3507 15.129 16.7 12.72H19.46C19.3057 14.2689 18.6745 15.7318 17.6536 16.9067C16.6326 18.0817 15.2722 18.9109 13.76 19.28V19.25Z"
            fill="#ffffff"
          ></path>
        </g>
      </svg>
    ),
  },
  {
    key: "ask",
    label: "Ask HN",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          <path
            d="M12 3C7.04 3 3 7.04 3 12C3 16.96 7.04 21 12 21C16.96 21 21 16.96 21 12C21 7.04 16.96 3 12 3ZM12 19.5C7.86 19.5 4.5 16.14 4.5 12C4.5 7.86 7.86 4.5 12 4.5C16.14 4.5 19.5 7.86 19.5 12C19.5 16.14 16.14 19.5 12 19.5ZM14.3 7.7C14.91 8.31 15.25 9.13 15.25 10C15.25 10.87 14.91 11.68 14.3 12.3C13.87 12.73 13.33 13.03 12.75 13.16V13.5C12.75 13.91 12.41 14.25 12 14.25C11.59 14.25 11.25 13.91 11.25 13.5V12.5C11.25 12.09 11.59 11.75 12 11.75C12.47 11.75 12.91 11.57 13.24 11.24C13.57 10.91 13.75 10.47 13.75 10C13.75 9.53 13.57 9.09 13.24 8.76C12.58 8.1 11.43 8.1 10.77 8.76C10.44 9.09 10.26 9.53 10.26 10C10.26 10.41 9.92 10.75 9.51 10.75C9.1 10.75 8.76 10.41 8.76 10C8.76 9.13 9.1 8.32 9.71 7.7C10.94 6.47 13.08 6.47 14.31 7.7H14.3ZM13 16.25C13 16.8 12.55 17.25 12 17.25C11.45 17.25 11 16.8 11 16.25C11 15.7 11.45 15.25 12 15.25C12.55 15.25 13 15.7 13 16.25Z"
            fill="#ffffff"
          ></path>
        </g>
      </svg>
    ),
  },
  {
    key: "show",
    label: "Show HN",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15.75 5.99996V10.5817L20.25 15.4567V19.5L14.85 17.25H14.164C14.2486 17.7211 14.3143 18.3821 14.142 18.9632C13.9659 19.5569 13.4881 20.2215 13.1356 20.6687C12.9464 20.9088 12.7667 21.1187 12.6346 21.2684C12.5683 21.3434 12.5134 21.404 12.4746 21.4463C12.4552 21.4674 12.4398 21.484 12.429 21.4957L12.4162 21.5094L12.4125 21.5133L12.4113 21.5145L12.4108 21.5151L11.8348 22.1242L11.2932 21.4844L11.2915 21.4825L11.2881 21.4784L11.2764 21.4644C11.2665 21.4525 11.2525 21.4357 11.235 21.4143C11.2 21.3715 11.1507 21.3104 11.0913 21.2347C10.9731 21.0839 10.8128 20.8723 10.6459 20.6301C10.3367 20.1815 9.91547 19.504 9.79514 18.8955C9.68449 18.3359 9.79889 17.7103 9.92202 17.25H9.15L3.75 19.5V15.4567L8.25 10.5817V5.99996C8.25 5.35551 8.54034 4.80104 8.87841 4.36963C9.21911 3.93484 9.65484 3.56455 10.0602 3.2711C10.4698 2.97466 10.8748 2.73774 11.175 2.57572C11.326 2.49424 11.4525 2.43056 11.5426 2.38666C11.5877 2.36469 11.6238 2.34761 11.6494 2.33567L11.6799 2.32162L11.6889 2.31754L11.6917 2.31624L11.6935 2.31543L12 2.17822L12.3072 2.31577L12.3083 2.31624L12.3111 2.31754L12.3201 2.32162L12.3506 2.33567C12.3762 2.34761 12.4123 2.36469 12.4574 2.38666C12.5475 2.43056 12.674 2.49424 12.825 2.57572C13.1252 2.73774 13.5302 2.97466 13.9398 3.2711C14.3452 3.56455 14.7809 3.93484 15.1216 4.36963C15.4597 4.80104 15.75 5.35551 15.75 5.99996ZM11.4896 17.25C11.4625 17.3292 11.4346 17.4157 11.4078 17.5068C11.2792 17.9448 11.2175 18.3559 11.2666 18.6045C11.3201 18.8746 11.5662 19.3221 11.881 19.7789L11.9023 19.8097C11.9206 19.7869 11.939 19.7637 11.9575 19.7402C12.3185 19.2821 12.6193 18.8218 12.7039 18.5367C12.7799 18.2806 12.7573 17.8699 12.6733 17.4389C12.6605 17.3731 12.6468 17.3098 12.633 17.25H11.4896ZM15.75 16V12.7932L18.75 16.0432V17.25L15.75 16ZM14.25 5.99996V15.75H9.75V5.99996C9.75 5.81598 9.83466 5.58123 10.0591 5.29482C10.2809 5.01178 10.5952 4.73562 10.9398 4.48618C11.2802 4.23973 11.6252 4.0373 11.8875 3.89571C11.9272 3.87428 11.9648 3.85435 12 3.83598C12.0352 3.85435 12.0728 3.87428 12.1125 3.89571C12.3748 4.0373 12.7198 4.23973 13.0602 4.48618C13.4048 4.73562 13.7191 5.01178 13.9409 5.29482C14.1653 5.58123 14.25 5.81598 14.25 5.99996ZM8.25 12.7932V16L5.25 17.25V16.0432L8.25 12.7932Z"
            fill="#ffffff"
          ></path>
        </g>
      </svg>
    ),
  },
  {
    key: "jobs",
    label: "Jobs",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          <path
            d="M19 6.25002H15.25V5.00002C15.2141 4.50381 14.9839 4.04177 14.6095 3.71415C14.2351 3.38654 13.7466 3.21977 13.25 3.25002H10.75C10.2534 3.21977 9.76491 3.38654 9.39049 3.71415C9.01607 4.04177 8.78593 4.50381 8.75 5.00002V6.25002H5C4.53668 6.25265 4.09309 6.43786 3.76546 6.76549C3.43784 7.09311 3.25263 7.5367 3.25 8.00002V18C3.25263 18.4633 3.43784 18.9069 3.76546 19.2346C4.09309 19.5622 4.53668 19.7474 5 19.75H19C19.4633 19.7474 19.9069 19.5622 20.2345 19.2346C20.5622 18.9069 20.7474 18.4633 20.75 18V8.00002C20.7474 7.5367 20.5622 7.09311 20.2345 6.76549C19.9069 6.43786 19.4633 6.25265 19 6.25002ZM10.25 5.00002C10.25 4.92002 10.44 4.75002 10.75 4.75002H13.25C13.56 4.75002 13.75 4.92002 13.75 5.00002V6.25002H10.25V5.00002ZM5 7.75002H19C19.0663 7.75002 19.1299 7.77636 19.1768 7.82325C19.2237 7.87013 19.25 7.93372 19.25 8.00002V11.25H4.75V8.00002C4.75 7.93372 4.77634 7.87013 4.82322 7.82325C4.87011 7.77636 4.9337 7.75002 5 7.75002ZM8.75 12.75H15.25V14.25H8.75V12.75ZM19 18.25H5C4.9337 18.25 4.87011 18.2237 4.82322 18.1768C4.77634 18.1299 4.75 18.0663 4.75 18V12.75H7.25V15C7.25259 15.1981 7.33244 15.3874 7.47253 15.5275C7.61263 15.6676 7.80189 15.7474 8 15.75H16C16.1981 15.7474 16.3874 15.6676 16.5275 15.5275C16.6676 15.3874 16.7474 15.1981 16.75 15V12.75H19.25V18C19.25 18.0663 19.2237 18.1299 19.1768 18.1768C19.1299 18.2237 19.0663 18.25 19 18.25Z"
            fill="#f2f2f2"
          ></path>
        </g>
      </svg>
    ),
  },
  {
    key: "launches",
    label: "Launches",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          <path
            d="M19.42 4.44996C19.3203 4.38118 19.2053 4.33792 19.085 4.32397C18.9647 4.31002 18.8428 4.32581 18.73 4.36996C17.5396 4.87622 16.284 5.21284 15 5.36996C14.1879 5.15275 13.4127 4.81571 12.7 4.36996C11.7794 3.80309 10.7625 3.40992 9.7 3.20996C7.99309 3.36092 6.31266 3.73061 4.7 4.30996C4.55144 4.36014 4.42234 4.45562 4.33086 4.58297C4.23938 4.71033 4.19012 4.86315 4.19 5.01996V20C4.19 20.1989 4.26902 20.3896 4.40967 20.5303C4.55032 20.6709 4.74109 20.75 4.94 20.75C5.13891 20.75 5.32968 20.6709 5.47033 20.5303C5.61098 20.3896 5.69 20.1989 5.69 20V14.15C6.9351 13.6993 8.23195 13.407 9.55 13.28C10.3964 13.4888 11.2057 13.8261 11.95 14.28C12.8201 14.8118 13.7734 15.1938 14.77 15.41H15C16.4483 15.2271 17.8648 14.8469 19.21 14.28C19.3513 14.2254 19.4729 14.1293 19.5585 14.0044C19.6442 13.8794 19.6901 13.7315 19.69 13.58V5.06996C19.6975 4.9526 19.6769 4.83514 19.63 4.72732C19.583 4.61949 19.511 4.52441 19.42 4.44996ZM18.25 13.08C17.2111 13.5101 16.1172 13.7928 15 13.92C14.1879 13.7028 13.4127 13.3657 12.7 12.92C11.7794 12.3531 10.7625 11.9599 9.7 11.76H9.5C8.21276 11.8759 6.94385 12.1445 5.72 12.56V5.55996C6.9651 5.10926 8.26195 4.81696 9.58 4.68996C10.4264 4.89885 11.2357 5.23609 11.98 5.68996C12.8501 6.22181 13.8034 6.60379 14.8 6.81996C15.9734 6.77394 17.1301 6.52702 18.22 6.08996L18.25 13.08Z"
            fill="#ffffff"
          ></path>
        </g>
      </svg>
    ),
  },
];

export default function Feed() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [onlyToday, setOnlyToday] = useState(false);
  const [showVpnWarning, setShowVpnWarning] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const vpnWarningShown = sessionStorage.getItem("vpnWarningShown");
    if (!vpnWarningShown) {
      setShowVpnWarning(true);
      sessionStorage.setItem("vpnWarningShown", "true");
    }
  }, [navigate]);

  const handleContinue = () => setShowVpnWarning(false);

  useEffect(() => {
    setLoading(true);
    setArticles([]);
    setPage(0);
  }, [category, query, onlyToday]);

  useEffect(() => {
    setLoading(true);
    fetchFeed({ category, query, limit: 20, page, onlyToday })
      .then((data) => {
        setArticles((prev) => (page === 0 ? data : [...prev, ...data]));
      })
      .finally(() => setLoading(false));
  }, [category, query, page, onlyToday]);

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(searchInput.trim());
  };

  return (
    <>
      {showVpnWarning && (
        <div className="vpn-modal-overlay">
          <div className="vpn-modal">
            <div>
              <p className="alert-sign">⚠️</p>
              <h3>Рекоммендуется включить VPN</h3>
            </div>
            <p>
              Данное приложение использует иностранное API. Для корректной
              работы, пожалуйста, включите VPN. Без VPN превью-фотографии и
              детали новостей могут не загрузиться.
            </p>
            <div className="vpn-modal-actions">
              <button className="btn btn-ghost" onClick={handleContinue}>
                ОК
              </button>
            </div>
          </div>
        </div>
      )}
      <main className="container">
        <h2>
          News <span className="gradient-text">feed</span>
        </h2>

        <form onSubmit={handleSearch} className="search-form">
          <input
            className="input"
            placeholder="Search latest news..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary br-sm">
            Search
          </button>
          {query && (
            <button
              type="button"
              className="btn btn-ghost br-sm"
              onClick={() => {
                setSearchInput("");
                setQuery("");
              }}
            >
              Clear
            </button>
          )}
        </form>

        <div className="chips">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              className={`chip ${c.key === category ? "active" : ""}`}
              onClick={() => setCategory(c.key)}
            >
              <div className="svg-container">{c.icon}</div>
              {c.label}
            </button>
          ))}
          <button
            className={`chip t-blue ${onlyToday ? "active" : ""}`}
            onClick={() => setOnlyToday(!onlyToday)}
          >
            Only today
          </button>
        </div>

        {loading && page === 0 ? (
          <div className="loader">
            <span />
          </div>
        ) : articles.length === 0 ? (
          <div className="card empty">
            {onlyToday ? "No news for today" : "No news found"}
          </div>
        ) : (
          <>
            <div className="grid">
              {articles.map((a) => (
                <NewsCard key={a.id} article={a} />
              ))}
            </div>

            <div className="load-more">
              <button
                className="btn btn-primary"
                onClick={() => setPage((p) => p + 1)}
                disabled={loading}
              >
                {loading ? "Loading..." : "More news"}
              </button>
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
