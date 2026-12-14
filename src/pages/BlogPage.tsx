import { useMemo, useState } from 'react';
import { ArrowLeft, Calendar, CheckCircle2, Search, Sparkles } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '../data/softwareContent';

export function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeTag, setActiveTag] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const tags = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.tag)))];

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      if (activeTag !== 'All' && p.tag !== activeTag) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q)
      );
    });
  }, [activeTag, search]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const paginatedPosts = filteredPosts.slice((page - 1) * pageSize, page * pageSize);
  const featuredPost = BLOG_POSTS[0];

  if (selectedPost) {
    return (
      <article className="max-w-4xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => setSelectedPost(null)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to all blog articles</span>
        </button>

        <div
          className="card-surface rounded-2xl border p-6 sm:p-8 space-y-5"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
        >
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {selectedPost.tag}
              </span>
              <span className="inline-flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                December 2026
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {selectedPost.title}
            </h1>
          </div>

          <div className="bg-white rounded-xl p-4 border" style={{ borderColor: 'var(--border-default)' }}>
            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="w-full max-h-72 object-contain mx-auto"
            />
          </div>

          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {selectedPost.excerpt}
          </p>

          <ul className="space-y-3 text-sm pt-2">
            {selectedPost.details.map((d) => (
              <li key={d} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    );
  }

  return (
    <div className="w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Blog &amp; Software Guides</h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Insights on offline GST invoicing, double-entry accounting, reporting, security &amp; multi-company licensing.
          </p>
        </div>

        <div className="relative min-w-[240px] sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <label htmlFor="blog-search" className="visually-hidden">Search blog articles</label>
          <input
            id="blog-search"
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search guides..."
            className="w-full rounded-lg border pl-9 pr-3 py-2 text-xs sm:text-sm bg-transparent"
            style={{ borderColor: 'var(--border-strong)' }}
          />
        </div>
      </div>

      {/* Featured Article Spotlight */}
      <section
        className="card-surface rounded-2xl border p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        style={{ background: 'var(--hero-bg)', borderColor: 'var(--border-default)' }}
      >
        <div className="lg:col-span-5 bg-white rounded-xl p-3 border" style={{ borderColor: 'var(--border-default)' }}>
          <img
            src={featuredPost.image}
            alt={featuredPost.title}
            className="w-full h-48 object-contain rounded"
          />
        </div>
        <div className="lg:col-span-7 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-600/12 border border-blue-600/30 px-3 py-1 text-[11px] font-semibold text-blue-700 dark:text-blue-300">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            <span>Featured Guide • {featuredPost.tag}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-snug">{featuredPost.title}</h2>
          <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {featuredPost.excerpt}
          </p>
          <button
            type="button"
            onClick={() => setSelectedPost(featuredPost)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs font-semibold cursor-pointer"
          >
            Read Featured Guide →
          </button>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <div
        role="group"
        aria-label="Filter articles by topic"
        className="inline-flex flex-wrap rounded-lg border p-0.5 text-xs"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-default)' }}
      >
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => {
              setActiveTag(tag);
              setPage(1);
            }}
            aria-pressed={activeTag === tag}
            className={`px-3.5 py-1.5 rounded-md font-medium cursor-pointer ${
              activeTag === tag ? 'bg-blue-600 text-white' : ''
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {paginatedPosts.map((post) => (
          <article
            key={post.id}
            className="card-surface rounded-xl border overflow-hidden flex flex-col justify-between"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
          >
            <div>
              <div className="bg-white p-3 border-b" style={{ borderColor: 'var(--border-default)' }}>
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-40 object-contain"
                />
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                    {post.tag}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>Dec 2026</span>
                </div>
                <h3 className="text-base font-bold leading-snug">{post.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {post.excerpt}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <button
                type="button"
                onClick={() => setSelectedPost(post)}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Read more →
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2 text-xs">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPage(p)}
              aria-current={page === p ? 'page' : undefined}
              className={`w-8 h-8 rounded-lg border font-semibold cursor-pointer ${
                page === p ? 'bg-blue-600 text-white border-blue-600' : 'hover:bg-slate-500/10'
              }`}
              style={page !== p ? { borderColor: 'var(--border-strong)' } : undefined}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
