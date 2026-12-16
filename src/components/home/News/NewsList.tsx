
import type { NewsItem } from "./types";

type NewsListProps = {
  items: NewsItem[];
};

export function NewsList({ items }: NewsListProps) {
  return (
    <div className="home-news-list">
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="home-news-list-item"
        >
          <span className="home-news-list-media">
            <img
              src={item.image}
              alt={item.imageAlt}
              className="home-news-list-image"
            />
          </span>

          <span className="home-news-list-content">
            <span className="home-news-list-category">
              {item.category}
            </span>

            <span className="home-news-list-title">
              {item.title}
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}
