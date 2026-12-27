import { useEffect, useState } from "react";
import { supabase } from "../../../utils/supabase";

import "./Articles.css";

const Articles = function () {
  const [latestArticles, setLatestArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    async function getLatestArticles() {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .order("published_at", { ascending: false })
        .limit(2);

      if (error) {
        console.error(error);
      } else {
        setLatestArticles(data);
      }

      setLoading(false);
    }

    getLatestArticles();

    const channel = supabase
      .channel("articles-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "articles" },
        () => {
          getLatestArticles();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);
  return (
    <section className="container latest-articles" id="latest-articles">
      <hgroup>
        <p className="latest-articles__pretitle">04</p>
        <h2 className="latest-articles__title">Latest Articles</h2>
      </hgroup>
      <div
        className={`latest-articles__loading ${!loading ? "is-hidden" : ""}`}
      >
        <div className="loader"></div>
        <p>Loading latest articles...</p>
      </div>
      <div
        className={`latest-articles__empty ${loading || latestArticles.length > 0 ? "is-hidden" : ""}`}
      >
        <p>No recent articles</p>
        <p>Recent articles will appear here once they are addded.</p>
      </div>
      <ul className="latest-articles__list">
        {latestArticles.map((article) => {
          return (
            <li
              className={`latest-article article--${article.id}`}
              key={article.id}
            >
              <article>
                <div className="latest-article__cover">
                  {article.cover_url && !photoError ? (
                    <img
                      src={article.cover_url}
                      alt={article.title}
                      onError={() => setPhotoError(true)}
                    />
                  ) : (
                    <p>Demo Cover</p>
                  )}
                </div>

                <div className="latest-article__content">
                  <div className="latest-article__meta">
                    <span className="latest-article__category">
                      {article.category}
                    </span>

                    <p>
                      <time dateTime={article.published_at}>
                        {new Date(article.published_at).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          },
                        )}
                      </time>
                      <span className="dot"> · </span>
                      <span className="latest-article__read-time">
                        {article.read_time} read
                      </span>
                    </p>
                  </div>

                  <hgroup>
                    <h3 className="latest-article__title">{article.title}</h3>
                    <p className="latest-article__excerpt">{article.excerpt}</p>
                  </hgroup>

                  <ul className="latest-article__tags">
                    {article.tags?.map((tag) => (
                      <li className="latest-article__tag" key={tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="latest-article__footer">
                    <a
                      href={`/blog/${article.slug}`}
                      className="latest-article__read-article"
                    >
                      Read Article →
                    </a>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      <a href="#" className="latest-articles__read-all-articles">
        Read All Articles {`->`}
      </a>
    </section>
  );
};

export default Articles;
