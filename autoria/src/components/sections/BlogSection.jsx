import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { fetchBlogPosts } from '../../services/api';

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

function BlogCard({ post }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-gray-100 cursor-pointer h-72 sm:h-80">
      {/* Background Image */}
      <img
        src={post.image}
        alt={post.title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        loading="lazy"
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" aria-hidden="true" />

      {/* Decorative dot pattern */}
      <div
        className="absolute bottom-4 right-4 w-24 h-24 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '8px 8px',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <span className="inline-block text-xs font-semibold text-red-400 bg-red-500/20 px-2 py-0.5 rounded-full mb-2">
          {post.category}
        </span>
        <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug line-clamp-2 group-hover:text-red-200 transition-colors">
          <a href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </a>
        </h3>
        <div className="flex items-center gap-3 text-white/60 text-xs">
          <span className="flex items-center gap-1">
            <Calendar size={11} aria-hidden="true" />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={11} aria-hidden="true" />
            {post.readTime}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function BlogSection() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogPosts(2)
      .then(setPosts)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-gray-50"
      aria-labelledby="blog-heading"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 id="blog-heading" className="text-xl font-bold text-gray-900">
          Latest blog posts
        </h2>
        <a
          href="/blog"
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors group"
        >
          Go to blog
          <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </a>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[0, 1].map(i => (
            <div key={i} className="h-72 rounded-2xl bg-gray-100 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {posts.map(post => <BlogCard key={post.id} post={post} />)}
        </div>
      )}
    </section>
  );
}
