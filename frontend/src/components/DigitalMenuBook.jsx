import { useRef, useState, useEffect, forwardRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import {
  Clock,
  MapPin,
  Flame,
  ShoppingCart,
  Bookmark,
  BookmarkCheck,
  Award,
  Leaf,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const SPICE_COLOR = {
  Mild: '#7fbf7f',
  Medium: '#f0ad4e',
  Hot: '#d9534f',
};

// ---------------- Single Dish Page ----------------
const DishPage = forwardRef(({ item, bookmarks, onToggleBookmark, pageNumber, totalPages }, ref) => {
  const { user } = useAuth();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [instructions, setInstructions] = useState('');
  const [added, setAdded] = useState(false);

  const isBookmarked = bookmarks?.includes(item._id);

  const handleAdd = () => {
    addItem(item, qty, instructions);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="book-page" ref={ref}>
      <div className="page-inner">
        <div className="page-image-wrap">
          <img src={item.image} alt={item.name} className="page-image" />
          {item.isChefRecommended && (
            <div className="chef-badge">
              <Award size={14} /> Chef's Signature
            </div>
          )}
          {user && (
            <button
              className="bookmark-btn"
              onClick={() => onToggleBookmark(item._id)}
              title="Bookmark this page"
            >
              {isBookmarked ? (
                <BookmarkCheck size={20} color="var(--color-gold)" fill="var(--color-gold)" />
              ) : (
                <Bookmark size={20} color="var(--color-gold-light)" />
              )}
            </button>
          )}
        </div>

        <div className="page-content">
          <h2 className="dish-name">{item.name}</h2>
          <div className="dish-divider" />

          <p className="dish-specialty">{item.specialty}</p>

          <div className="dish-meta-row">
            <div className="meta-item">
              <Clock size={15} />
              <span>Est. Time: {item.preparationTime} Minutes</span>
            </div>
            <div className="meta-item">
              <MapPin size={15} />
              <span>Origin: {item.origin}</span>
            </div>
          </div>

          <div className="ingredients-box">
            <span className="ingredients-label">Ingredients</span>
            <p className="ingredients-text">{item.ingredients.join(', ')}</p>
          </div>

          <div className="dish-meta-row">
            <div className="meta-item">
              <Flame size={15} color={SPICE_COLOR[item.spiceLevel]} />
              <span style={{ color: SPICE_COLOR[item.spiceLevel] }}>{item.spiceLevel}</span>
            </div>
            <div className="meta-item">
              <span>{item.calories} kcal</span>
            </div>
          </div>

          {item.dietaryInfo?.length > 0 && (
            <div className="dietary-tags">
              {item.dietaryInfo.map((tag) => (
                <span key={tag} className="dietary-tag">
                  <Leaf size={11} /> {tag}
                </span>
              ))}
            </div>
          )}

          <div className="price-row">
            <span className="dish-price">₹{item.price}</span>
          </div>

          <div className="action-row">
            <div className="qty-control">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
            <button className="btn btn-solid btn-sm add-to-cart-btn" onClick={handleAdd}>
              <ShoppingCart size={15} /> {added ? 'Added!' : 'Add to Cart'}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={handleAdd}>
              Pre-Order
            </button>
          </div>

          <input
            type="text"
            placeholder="Special instructions (e.g. No onions, Extra spicy)"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            className="instructions-input"
          />
        </div>

        <div className="page-footer">
          <span className="page-number">
            Page {pageNumber} of {totalPages}
          </span>
        </div>
      </div>
    </div>
  );
});
DishPage.displayName = 'DishPage';

// ---------------- Cover Page ----------------
const CoverPage = forwardRef((props, ref) => (
  <div className="book-page cover-page" ref={ref}>
    <div className="cover-inner">
      <div className="cover-emblem">DE</div>
      <h1 className="cover-title">DineEase</h1>
      <p className="cover-subtitle">The Culinary Compendium</p>
      <div className="dish-divider" style={{ margin: '24px auto' }} />
      <p className="cover-tagline">Open to begin your journey through flavour</p>
    </div>
  </div>
));
CoverPage.displayName = 'CoverPage';

// ---------------- Section Complete Page ----------------
const CompletePage = forwardRef(({ category, onNextCategory, onBackToCategories, nextCategoryName }, ref) => (
  <div className="book-page complete-page" ref={ref}>
    <div className="complete-inner">
      <h2 className="complete-title">Explore More Dishes</h2>
      <div className="dish-divider" />
      <p className="complete-text">
        You've reached the end of the <strong>{category}</strong> chapter.
      </p>
      <div className="complete-actions">
        {nextCategoryName && (
          <button className="btn btn-solid btn-sm" onClick={onNextCategory}>
            Next Category: {nextCategoryName} <ChevronRight size={15} />
          </button>
        )}
        <button className="btn btn-ghost btn-sm" onClick={onBackToCategories}>
          Back To Categories
        </button>
      </div>
    </div>
  </div>
));
CompletePage.displayName = 'CompletePage';

// ---------------- Empty Page (for back cover / blank) ----------------
const BlankPage = forwardRef((props, ref) => (
  <div className="book-page blank-page" ref={ref}>
    <div className="blank-inner">
      <div className="cover-emblem small">DE</div>
    </div>
  </div>
));
BlankPage.displayName = 'BlankPage';

const CATEGORIES = ['Veg', 'Non-Veg', 'Main Course', 'Desserts', 'Beverages', 'Combos'];
const EXTRA_CHAPTERS = ["Chef's Special", 'Seasonal Specials'];

const DigitalMenuBook = () => {
  const { user } = useAuth();
  const [allItems, setAllItems] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [search, setSearch] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const bookRef = useRef(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const { data } = await api.get('/menu');
        setAllItems(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  useEffect(() => {
    if (!user) return;
    api
      .get('/menu/bookmarks/me')
      .then(({ data }) => setBookmarks(data.map((d) => d._id)))
      .catch(() => {});
    api
      .get('/menu/recently-viewed/me')
      .then(({ data }) => setRecentlyViewed(data))
      .catch(() => {});
    api
      .get('/menu/recommendations/me')
      .then(({ data }) => setRecommendations(data))
      .catch(() => {});
  }, [user]);

  const handleToggleBookmark = async (itemId) => {
    if (!user) return;
    try {
      const { data } = await api.post(`/menu/${itemId}/bookmark`);
      if (data.bookmarked) {
        setBookmarks((prev) => [...prev, itemId]);
      } else {
        setBookmarks((prev) => prev.filter((id) => id !== itemId));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const recordView = (itemId) => {
    if (!user) return;
    api.post(`/menu/${itemId}/view`).catch(() => {});
  };

  const itemsForCategory = (cat) =>
    allItems.filter((i) => i.category === cat).sort((a, b) => a.pageOrder - b.pageOrder);

  const categoryItems = activeCategory ? itemsForCategory(activeCategory) : [];

  const openCategory = (cat) => {
    setActiveCategory(cat);
    setShowSearchResults(false);
    setTimeout(() => {
      if (bookRef.current) {
        bookRef.current.pageFlip().flip(1);
      }
    }, 100);
  };

  const goToCategory = (cat) => {
    setActiveCategory(cat);
    setShowSearchResults(false);
  };

  const handleNextCategory = () => {
    const idx = CATEGORIES.indexOf(activeCategory);
    if (idx >= 0 && idx < CATEGORIES.length - 1) {
      goToCategory(CATEGORIES[idx + 1]);
      setTimeout(() => bookRef.current?.pageFlip().flip(1), 100);
    }
  };

  const onFlip = (e) => {
    const idx = e.data;
    setCurrentPage(idx);
    const item = categoryItems[idx - 1];
    if (item) recordView(item._id);
  };

  // keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (!bookRef.current) return;
      if (e.key === 'ArrowRight') bookRef.current.pageFlip().flipNext();
      if (e.key === 'ArrowLeft') bookRef.current.pageFlip().flipPrev();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [activeCategory]);

  const searchResults = search.trim()
    ? allItems.filter((i) => i.name.toLowerCase().includes(search.trim().toLowerCase()))
    : [];

  const totalPages = categoryItems.length + 2; // cover-equivalent + dishes + complete page
  const nextCategoryIdx = CATEGORIES.indexOf(activeCategory) + 1;
  const nextCategoryName = nextCategoryIdx < CATEGORIES.length ? CATEGORIES[nextCategoryIdx] : null;

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p style={{ color: 'var(--color-text-muted)' }}>Opening the menu book...</p>
      </div>
    );
  }

  return (
    <div className="menu-book-layout">
      {/* Sidebar */}
      <aside className="menu-sidebar">
        <h3 className="sidebar-title">Chapters</h3>
        <div className="divider-gold" style={{ margin: '8px 0 16px' }} />

        <div className="search-box">
          <input
            type="text"
            placeholder="Search the book..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setShowSearchResults(true);
            }}
          />
        </div>

        {showSearchResults && search.trim() && (
          <div className="search-results">
            {searchResults.length === 0 && <p className="muted">No dishes found.</p>}
            {searchResults.map((item) => (
              <div
                key={item._id}
                className="search-result-item"
                onClick={() => {
                  goToCategory(item.category);
                  setSearch('');
                  setShowSearchResults(false);
                  setTimeout(() => {
                    const idx = itemsForCategory(item.category).findIndex((i) => i._id === item._id);
                    bookRef.current?.pageFlip().flip(idx + 1);
                  }, 150);
                }}
              >
                <img src={item.image} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.category}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        <nav className="category-nav">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => openCategory(cat)}
            >
              {cat}
              <span className="count">{itemsForCategory(cat).length}</span>
            </button>
          ))}
        </nav>

        <h3 className="sidebar-title" style={{ marginTop: '24px' }}>
          Special Chapters
        </h3>
        <div className="divider-gold" style={{ margin: '8px 0 16px' }} />
        <nav className="category-nav">
          {EXTRA_CHAPTERS.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => openCategory(cat)}
              disabled={itemsForCategory(cat).length === 0}
            >
              {cat}
              <span className="count">{itemsForCategory(cat).length}</span>
            </button>
          ))}
        </nav>

        {user && recentlyViewed.length > 0 && (
          <>
            <h3 className="sidebar-title" style={{ marginTop: '24px' }}>
              Recently Viewed
            </h3>
            <div className="divider-gold" style={{ margin: '8px 0 16px' }} />
            <div className="mini-list">
              {recentlyViewed.slice(0, 4).map((item) => (
                <div
                  key={item._id}
                  className="mini-item"
                  onClick={() => {
                    goToCategory(item.category);
                    setTimeout(() => {
                      const idx = itemsForCategory(item.category).findIndex((i) => i._id === item._id);
                      bookRef.current?.pageFlip().flip(idx + 1);
                    }, 150);
                  }}
                >
                  <img src={item.image} alt={item.name} />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {user && recommendations.length > 0 && (
          <>
            <h3 className="sidebar-title" style={{ marginTop: '24px' }}>
              Recommended For You
            </h3>
            <div className="divider-gold" style={{ margin: '8px 0 16px' }} />
            <div className="mini-list">
              {recommendations.slice(0, 4).map((item) => (
                <div
                  key={item._id}
                  className="mini-item"
                  onClick={() => {
                    goToCategory(item.category);
                    setTimeout(() => {
                      const idx = itemsForCategory(item.category).findIndex((i) => i._id === item._id);
                      bookRef.current?.pageFlip().flip(idx + 1);
                    }, 150);
                  }}
                >
                  <img src={item.image} alt={item.name} />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </aside>

      {/* Book */}
      <div className="book-area">
        {!activeCategory ? (
          <div className="book-closed">
            <div className="cover-emblem large">DE</div>
            <h1 className="cover-title">DineEase</h1>
            <p className="cover-subtitle">The Culinary Compendium</p>
            <div className="divider-gold" />
            <p className="cover-tagline">Select a chapter from the sidebar to open the book</p>
          </div>
        ) : (
          <>
            <div className="book-nav-controls">
              <button onClick={() => bookRef.current?.pageFlip().flipPrev()} className="nav-arrow">
                <ChevronLeft size={22} />
              </button>

              <HTMLFlipBook
                width={380}
                height={560}
                size="stretch"
                minWidth={280}
                maxWidth={500}
                minHeight={420}
                maxHeight={700}
                showCover={false}
                mobileScrollSupport={true}
                onFlip={onFlip}
                ref={bookRef}
                className="flip-book"
                key={activeCategory}
                flippingTime={700}
                useMouseEvents={true}
              >
                <CoverPage />
                {categoryItems.map((item, idx) => (
                  <DishPage
                    key={item._id}
                    item={item}
                    bookmarks={bookmarks}
                    onToggleBookmark={handleToggleBookmark}
                    pageNumber={idx + 1}
                    totalPages={categoryItems.length}
                  />
                ))}
                <CompletePage
                  category={activeCategory}
                  nextCategoryName={nextCategoryName}
                  onNextCategory={handleNextCategory}
                  onBackToCategories={() => setActiveCategory(null)}
                />
              </HTMLFlipBook>

              <button onClick={() => bookRef.current?.pageFlip().flipNext()} className="nav-arrow">
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="book-progress">
              <span>
                {activeCategory} — Page {Math.max(0, currentPage)} of {categoryItems.length + 1}
              </span>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${(currentPage / (categoryItems.length + 1)) * 100}%`,
                  }}
                />
              </div>
            </div>
          </>
        )}
      </div>

      <style>{MENU_BOOK_STYLES}</style>
    </div>
  );
};

const MENU_BOOK_STYLES = `
.menu-book-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 32px;
  align-items: start;
  min-height: 75vh;
}

@media (max-width: 980px) {
  .menu-book-layout {
    grid-template-columns: 1fr;
  }
}

.menu-sidebar {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 24px;
  position: sticky;
  top: 100px;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
}

@media (max-width: 980px) {
  .menu-sidebar { position: static; max-height: none; }
}

.sidebar-title {
  font-family: var(--font-serif);
  font-size: 18px;
  letter-spacing: 0.05em;
  color: var(--color-gold-light);
}

.search-box input {
  width: 100%;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 10px 12px;
  color: var(--color-text);
  font-size: 14px;
  margin-bottom: 12px;
}
.search-box input:focus {
  outline: none;
  border-color: var(--color-gold);
}

.search-results {
  max-height: 260px;
  overflow-y: auto;
  margin-bottom: 12px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-bg);
}
.search-result-item {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 8px 10px;
  cursor: pointer;
  transition: background 0.2s;
}
.search-result-item:hover { background: rgba(212,175,55,0.08); }
.search-result-item img {
  width: 40px; height: 40px; border-radius: 6px; object-fit: cover; flex-shrink: 0;
}
.search-result-item div { display: flex; flex-direction: column; font-size: 13px; }
.search-result-item span { color: var(--color-text-muted); font-size: 11px; }
.muted { color: var(--color-text-muted); font-size: 13px; padding: 10px; }

.category-nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.category-btn {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  letter-spacing: 0.03em;
  font-family: var(--font-serif);
  transition: all 0.25s;
  text-align: left;
}
.category-btn:hover {
  border-color: var(--color-gold);
  background: rgba(212,175,55,0.06);
}
.category-btn.active {
  background: linear-gradient(135deg, rgba(212,175,55,0.18), rgba(156,124,31,0.08));
  border-color: var(--color-gold);
  color: var(--color-gold-light);
}
.category-btn .count {
  font-size: 11px;
  background: rgba(212,175,55,0.15);
  border-radius: 12px;
  padding: 2px 8px;
  font-family: var(--font-sans);
}

.mini-list { display: flex; flex-direction: column; gap: 8px; }
.mini-item {
  display: flex; align-items: center; gap: 10px;
  cursor: pointer; padding: 6px; border-radius: 6px;
  transition: background 0.2s;
}
.mini-item:hover { background: rgba(212,175,55,0.06); }
.mini-item img { width: 36px; height: 36px; border-radius: 6px; object-fit: cover; }
.mini-item span { font-size: 13px; }

.book-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 65vh;
}

.book-closed {
  text-align: center;
  padding: 60px 40px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: radial-gradient(circle at top, rgba(212,175,55,0.06), transparent 70%);
  max-width: 480px;
}

.cover-emblem {
  width: 70px; height: 70px; border-radius: 50%;
  border: 2px solid var(--color-gold);
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-serif); font-size: 28px; font-weight: 800;
  color: var(--color-gold);
  margin: 0 auto 18px;
  background: radial-gradient(circle, rgba(212,175,55,0.12), transparent);
}
.cover-emblem.large { width: 100px; height: 100px; font-size: 38px; }
.cover-emblem.small { width: 50px; height: 50px; font-size: 20px; }

.cover-title {
  font-family: var(--font-serif);
  font-size: 36px;
  letter-spacing: 0.08em;
  color: var(--color-gold);
  margin-bottom: 4px;
}
.cover-subtitle {
  font-family: var(--font-script);
  font-style: italic;
  font-size: 18px;
  color: var(--color-text-muted);
}
.cover-tagline {
  font-size: 14px;
  color: var(--color-text-muted);
  margin-top: 12px;
}

.book-nav-controls {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  justify-content: center;
}

.nav-arrow {
  background: var(--color-bg-card);
  border: 1px solid var(--color-gold);
  color: var(--color-gold-light);
  border-radius: 50%;
  width: 44px; height: 44px;
  display: flex; align-items: center; justify-content: center;
  transition: all 0.25s;
  flex-shrink: 0;
}
.nav-arrow:hover {
  background: var(--color-gold);
  color: #1a1208;
  box-shadow: var(--shadow-gold);
}

@media (max-width: 700px) {
  .nav-arrow { display: none; }
}

.flip-book {
  box-shadow: 0 30px 80px rgba(0,0,0,0.6), 0 0 0 12px #1a140a, 0 0 0 14px #3a2c12;
  border-radius: 6px;
}

.book-page {
  background: linear-gradient(135deg, var(--color-cream) 0%, var(--color-cream-dark) 100%);
  color: #2b2014;
  overflow: hidden;
  position: relative;
}

.page-inner {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 18px;
  overflow-y: auto;
}

.page-image-wrap {
  position: relative;
  width: 100%;
  height: 42%;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: 0 6px 18px rgba(0,0,0,0.25);
}
.page-image {
  width: 100%; height: 100%; object-fit: cover;
}

.chef-badge {
  position: absolute;
  top: 10px; left: 10px;
  background: linear-gradient(135deg, var(--color-gold-light), var(--color-gold-dark));
  color: #1a1208;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 5px 10px;
  border-radius: 20px;
  display: flex; align-items: center; gap: 4px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
}

.bookmark-btn {
  position: absolute;
  top: 10px; right: 10px;
  background: rgba(20,15,8,0.55);
  border: none;
  border-radius: 50%;
  width: 34px; height: 34px;
  display: flex; align-items: center; justify-content: center;
}

.page-content {
  padding-top: 14px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.dish-name {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 700;
  color: #3a2c14;
  letter-spacing: 0.02em;
}

.dish-divider {
  width: 50px; height: 2px;
  background: linear-gradient(90deg, transparent, #b08d3f, transparent);
  margin: 8px 0 10px;
}

.dish-specialty {
  font-family: var(--font-script);
  font-size: 15px;
  line-height: 1.5;
  color: #4a3a22;
  font-style: italic;
  margin-bottom: 12px;
}

.dish-meta-row {
  display: flex;
  gap: 18px;
  font-size: 12px;
  color: #5a4628;
  margin-bottom: 10px;
  flex-wrap: wrap;
}
.meta-item { display: flex; align-items: center; gap: 5px; }

.ingredients-box {
  background: rgba(176,141,63,0.1);
  border: 1px solid rgba(176,141,63,0.3);
  border-radius: 6px;
  padding: 8px 12px;
  margin-bottom: 10px;
}
.ingredients-label {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #9c7c1f;
  font-weight: 700;
}
.ingredients-text {
  font-size: 12.5px;
  color: #4a3a22;
  margin-top: 4px;
  line-height: 1.5;
}

.dietary-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.dietary-tag {
  display: flex; align-items: center; gap: 4px;
  font-size: 10.5px;
  border: 1px solid #b08d3f;
  border-radius: 12px;
  padding: 3px 9px;
  color: #6e5827;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.price-row {
  margin: 6px 0 10px;
}
.dish-price {
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 800;
  color: #8a6914;
}

.action-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.qty-control {
  display: flex;
  align-items: center;
  border: 1px solid #b08d3f;
  border-radius: 6px;
  overflow: hidden;
}
.qty-control button {
  background: rgba(176,141,63,0.15);
  border: none;
  width: 28px; height: 28px;
  font-size: 16px;
  color: #4a3a22;
}
.qty-control span {
  width: 32px;
  text-align: center;
  font-size: 14px;
  color: #2b2014;
}

.add-to-cart-btn {
  font-size: 11px !important;
}

.instructions-input {
  width: 100%;
  border: 1px solid rgba(176,141,63,0.4);
  border-radius: 6px;
  padding: 8px 10px;
  font-size: 12px;
  background: rgba(255,255,255,0.4);
  color: #2b2014;
  font-family: var(--font-sans);
}
.instructions-input:focus {
  outline: none;
  border-color: #b08d3f;
}

.page-footer {
  text-align: center;
  padding-top: 8px;
  font-size: 11px;
  color: #9c7c1f;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-family: var(--font-serif);
}

.cover-page .cover-inner,
.complete-page .complete-inner,
.blank-page .blank-inner {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 30px;
}

.cover-page .cover-title,
.complete-page .complete-title {
  color: #3a2c14;
  font-size: 32px;
}
.cover-page .cover-subtitle {
  color: #6e5827;
}
.cover-page .cover-tagline {
  color: #6e5827;
}

.complete-title {
  font-family: var(--font-serif);
  font-weight: 700;
}
.complete-text {
  font-size: 15px;
  color: #4a3a22;
  margin: 10px 0 20px;
}
.complete-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.complete-actions .btn {
  color: #4a3a22;
}
.complete-actions .btn-solid {
  color: #1a1208;
}

.book-progress {
  margin-top: 20px;
  text-align: center;
  width: 100%;
  max-width: 420px;
}
.book-progress span {
  font-size: 13px;
  color: var(--color-text-muted);
  letter-spacing: 0.04em;
}
.progress-bar {
  height: 4px;
  background: rgba(255,255,255,0.08);
  border-radius: 4px;
  margin-top: 8px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-gold-dark), var(--color-gold));
  transition: width 0.4s ease;
}
`;

export default DigitalMenuBook;
