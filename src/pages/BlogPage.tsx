import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/salonData';
import { SafeImage } from '../components/SafeImage';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function BlogPage() {
  const { slug } = useParams<{ slug?: string }>();
  const activePost = slug ? BLOG_POSTS.find((p) => p.slug === slug) : null;

  if (slug && activePost) {
    return (
      <article className="py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <Breadcrumbs items={[{ label: 'Beauty Journal', to: '/blog' }, { label: activePost.title }]} />

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7C6D68] hover:text-[#2B1B17]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Articles</span>
          </Link>

          <header className="space-y-4">
            <p className="text-xs text-[#7C6D68]">
              {activePost.category} · {activePost.date} · {activePost.readTime} · By {activePost.author}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#2B1B17] leading-tight">
              {activePost.title}
            </h1>
            <p className="text-lg text-[#7C6D68]">{activePost.excerpt}</p>
          </header>

          <div className="aspect-[16/9] rounded-[14px] overflow-hidden bg-[#F1E4D8]">
            <SafeImage
              src={activePost.image}
              alt={activePost.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6 text-base text-[#2F2421] leading-relaxed">
            {activePost.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2">
                <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                  {sec.heading}
                </h2>
                <p>{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="rounded-[14px] bg-[#F1E4D8] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                Ready to Book Your Ritual?
              </h2>
              <p className="text-sm text-[#7C6D68]">
                Reserve a consultation with {activePost.author} in Austin.
              </p>
            </div>
            <Link
              to="/book"
              className="px-6 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium whitespace-nowrap self-start sm:self-auto"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs items={[{ label: 'Beauty Tips Blog' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Editorial Guides
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              The Aurora Beauty Journal
            </h1>
            <p className="text-base text-[#7C6D68]">
              Practical advice on dimensional hair care, barrier skincare, makeup prep, and stress-free bridal timelines.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group rounded-[14px] bg-white/80 border border-[#2B1B17]/10 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#F1E4D8]">
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-xs text-[#7C6D68]">
                    {post.category} · {post.readTime} · {post.date}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#2B1B17] group-hover:text-[#C2185B] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#7C6D68]">{post.excerpt}</p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C2185B]">
                  Read Full Guide <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
