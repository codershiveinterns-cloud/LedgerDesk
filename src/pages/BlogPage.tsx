import { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '../data/softwareContent';

export function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeTag, setActiveTag] = useState<string>('All');

  const tags = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.tag)))];
  const filteredPosts =
    activeTag === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.tag === activeTag);

  if (selectedPost) {
    return (
      <article className="max-w-3xl mx-auto space-y-6">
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
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {selectedPost.tag}
            </span>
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
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Blog &amp; Software Guides</h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Guides covering offline GST invoicing, double-entry accounting, and enterprise licensing.
          </p>
        </div>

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
              onClick={() => setActiveTag(tag)}
              aria-pressed={activeTag === tag}
              className={`px-3 py-1.5 rounded-md font-medium cursor-pointer ${
                activeTag === tag ? 'bg-blue-600 text-white' : ''
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {filteredPosts.map((post) => (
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
                <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  {post.tag}
                </span>
                <h2 className="text-base font-bold leading-snug">{post.title}</h2>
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
                Read Full Article →
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
