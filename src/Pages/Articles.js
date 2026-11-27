import React, { useState, useRef, useMemo } from "react";
import "../styles/Articles.css";
import {
  FaSearch,
  FaArrowRight,
  FaRegClock,
  FaRegCalendarAlt,
  FaStar,
} from "react-icons/fa";
import article1 from "../assets/article1.png";
import article2 from "../assets/article2.png";
import article3 from "../assets/article3.png";

const images = [article1, article2, article3];

const departments = [
  "Cardiology",
  "Orthopedics",
  "Pediatrics",
  "Neurology",
  "Obstetrics & Gynecology",
  "Otorhinolaryngology",
  "Plastic & Reconstructive Surgery",
];

const authors = ["Dr. Dominic Stonehart", "Dr. Ananya Rao", "Dr. Rohan Mehta"];

const allArticles = Array.from({ length: 12 }, (_, index) => ({
  id: index,
  title: "The trend was noticed during a survey by Bumble",
  description:
    "If you scroll around on your social feed elsewhere, it’s a good opportunity to stop thinking others have it all put together. Real stories from real people remind us that everyone is figuring things out as they go, and that’s perfectly okay.",
  img: images[index % 3],
  author: authors[index % 3],
  date: "27 Nov 2026",
  readTime: `${4 + (index % 4)} min read`,
}));

const PAGE_SIZE = 6;
const CLAMP = 110;

export default function Articles() {
  const [activeButton, setActiveButton] = useState("Cardiology");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [expanded, setExpanded] = useState({});

  // Drag scroll for category pills
  const pillsRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX - pillsRef.current.offsetLeft;
    scrollLeft.current = pillsRef.current.scrollLeft;
  };
  const onStop = () => (isDragging.current = false);
  const onMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - pillsRef.current.offsetLeft;
    pillsRef.current.scrollLeft = scrollLeft.current - (x - startX.current);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allArticles;
    return allArticles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
    );
  }, [query]);

  const featured = filtered[0];
  const rest = filtered.slice(1, visible + 1);
  const hasMore = filtered.length - 1 > visible;

  const toggle = (id) => setExpanded((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div className="articles-page">
      {/* ================= Banner ================= */}
      <section className="articles-banner">
        <span className="ar-orb ar-orb-1" />
        <span className="ar-orb ar-orb-2" />
        <div className="articles-banner-content">
          <div className="ar-breadcrumb">
            Home <b>/</b> <span>News & Articles</span>
          </div>
          <h1>
            News & <span>Articles</span>
          </h1>
          <p>
            Empowering hospitals, physicians, and patients with real-time
            communication and clinical collaboration—because better care starts
            with better connection.
          </p>
        </div>
      </section>

      {/* ================= Search / Header ================= */}
      <section className="ar-container ar-toolbar">
        <div className="ar-toolbar-text">
          <span className="ar-eyebrow">Latest Updates</span>
          <h2 className="ar-title">
            Read <span>News & Articles</span>
          </h2>
          <p className="ar-sub">
            Stay informed with insights, research and stories from leading
            doctors and specialists.
          </p>
        </div>

        <div className="ar-search">
          <FaSearch />
          <input
            type="text"
            placeholder="Search articles..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(PAGE_SIZE);
            }}
          />
        </div>
      </section>

      {/* ================= Category pills ================= */}
      <section className="ar-container ar-pills-wrap">
        <div
          className="ar-pills"
          ref={pillsRef}
          onMouseDown={onDown}
          onMouseLeave={onStop}
          onMouseUp={onStop}
          onMouseMove={onMove}
        >
          {departments.map((dept) => (
            <button
              key={dept}
              className={`article-news-buttons ${
                activeButton === dept ? "active" : ""
              }`}
              onClick={() => setActiveButton(dept)}
            >
              {dept}
            </button>
          ))}
        </div>
      </section>

      {/* ================= Featured ================= */}
      {featured && (
        <section className="ar-container ar-featured-wrap">
          <article className="ar-featured">
            <div className="ar-featured-img">
              <img src={featured.img} alt={featured.title} />
              <span className="ar-badge">
                <FaStar /> Featured
              </span>
            </div>

            <div className="ar-featured-body">
              <span className="ar-tag">{activeButton}</span>
              <h3>{featured.title}</h3>
              <p>{featured.description}</p>

              <div className="ar-meta">
                <span>
                  <FaRegCalendarAlt /> {featured.date}
                </span>
                <span>
                  <FaRegClock /> {featured.readTime}
                </span>
              </div>

              <div className="ar-author-row">
                <div className="ar-author">
                  <div className="ar-avatar">{featured.author.charAt(4)}</div>
                  <div>
                    <b>{featured.author}</b>
                    <small>{activeButton} Specialist</small>
                  </div>
                </div>
                <a href="/" className="ar-cta">
                  Read Article <FaArrowRight />
                </a>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* ================= Grid ================= */}
      <section className="ar-container">
        {filtered.length === 0 ? (
          <div className="ar-empty">
            <FaSearch />
            <h4>No articles found</h4>
            <p>Try a different keyword.</p>
          </div>
        ) : (
          <div className="articles-grid">
            {rest.map((article) => {
              const isOpen = !!expanded[article.id];
              const long = article.description.length > CLAMP;
              return (
                <article className="articles-card" key={article.id}>
                  <div className="ar-card-img">
                    <img
                      src={article.img}
                      alt={article.title}
                      className="articles-image"
                    />
                    <span className="ar-tag ar-tag-float">{activeButton}</span>
                  </div>

                  <div className="articles-info">
                    <div className="ar-meta ar-meta-sm">
                      <span>
                        <FaRegCalendarAlt /> {article.date}
                      </span>
                      <span>
                        <FaRegClock /> {article.readTime}
                      </span>
                    </div>

                    <h3>{article.title}</h3>

                    <p className="article-text">
                      {isOpen || !long
                        ? article.description
                        : article.description.slice(0, CLAMP) + "..."}
                    </p>

                    <div className="ar-card-foot">
                      <span className="ar-by">{article.author}</span>
                      {long && (
                        <span
                          className="readmore-link"
                          onClick={() => toggle(article.id)}
                        >
                          {isOpen ? "Read Less" : "Read More"} <FaArrowRight />
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {hasMore && (
          <div className="ar-more">
            <button onClick={() => setVisible((v) => v + PAGE_SIZE)}>
              Load More Articles <FaArrowRight />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}