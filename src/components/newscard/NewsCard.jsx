import { useState } from "react";
import { Link } from "react-router-dom";
import { useUserData } from "../../context/UserDataContext";
import "./NewsCard.css";

export default function NewsCard({ article }) {
  const { isFavorite, toggleFavorite } = useUserData();
  const [isHovered, setIsHovered] = useState(false);
  const fav = isFavorite(article.id);

  const handleHeartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(article);
  };

  return (
    <Link
      to={`/news/${article.id}`}
      state={article}
      className="card news-card fade-in"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="news-card-img">
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          onError={(e) => (e.target.src = "/preview.png")}
        />
        <div className={`news-card-overlay ${isHovered ? "visible" : ""}`} />
        <button
          className={`news-card-heart ${fav ? "active" : ""} ${isHovered ? "visible" : ""}`}
          onClick={handleHeartClick}
          aria-label={fav ? "Delete from favorites" : "Add to favorites"}
        >
          <svg
            viewBox="0 0 24 24"
            fill={fav ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>
      <div className="news-card-body">
        <h3 className="news-card-title">{article.title}</h3>
        <p className="news-card-author">
          {article.description || "Author unknown"}
        </p>
        <div className="news-card-meta">
          <span>
            {new Date(article.publishedAt).toLocaleDateString("ru-RU")}
          </span>
        </div>
      </div>
    </Link>
  );
}
