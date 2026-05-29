import { ArrowUpRight, BookOpen } from 'lucide-react';
import { Chat3D, Globe3D, Target3D, Rocket3D, Chart3D } from '../components/icons/Icons3D';
import { useRouter } from '../router';
import { articles } from '../data/articles';
import { Reveal, RevealStagger } from '../components/Reveal';

const iconMap: Record<string, typeof Target3D> = {
  'AI Visibility': Target3D, 'AI Search': Chat3D, 'SEO Strategy': Globe3D,
  'AI Systems': Rocket3D, 'Web Structure': Chart3D, 'Small Business': Target3D,
  'Zimbabwe': Globe3D, 'Future of Search': Rocket3D,
};

export function Knowledge() {
  const { navigate } = useRouter();
  const featured = articles[0];
  const rest = articles.slice(1);
  const FeaturedIcon = iconMap[featured.category] || Target3D;

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative pt-32 sm:pt-40 pb-16 w-full bg-[#111827]">
        <div className="absolute inset-0 dot-grid pointer-events-none" aria-hidden="true" />
        <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-6">
          <Reveal>
            <p className="text-[13px] uppercase tracking-[0.18em] text-[#C96A2B] font-semibold mb-3">Knowledge Library</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display font-bold text-[clamp(2rem,6vw,3.8rem)] leading-[1.05] tracking-[-0.02em] mb-5 max-w-3xl text-[#F8FAFC]">
              Insights on <span className="text-[#C96A2B]">AI visibility</span> and modern search.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[15px] text-[#CBD5E1]/60 max-w-xl">
              {articles.length} guides on AI search optimization, structured data, and how businesses get discovered by AI systems.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Featured */}
      <section className="relative py-12 bg-[#0F172A] w-full">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-6">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C96A2B] font-semibold mb-4">Featured</p>
          </Reveal>
          <Reveal delay={0.06} direction="scale">
            <button
              onClick={() => navigate(`article-${featured.id}`)}
              className="group block w-full text-left rounded-[24px] border border-white/[0.06] bg-[#1E293B]/30 p-7 sm:p-10 lg:p-12 card-lift relative overflow-hidden"
            >
              {/* Background icon watermark */}
              <div className="absolute -top-8 -right-8 opacity-[0.03] pointer-events-none" aria-hidden="true">
                <FeaturedIcon size={220} />
              </div>

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C96A2B]/10 border border-[#C96A2B]/15 text-[11px] uppercase tracking-[0.15em] text-[#C96A2B] font-semibold">
                      {featured.category}
                    </span>
                    <span className="text-[12px] text-[#CBD5E1]/35">{featured.readTime} read</span>
                  </div>
                  <h2 className="font-display text-[clamp(1.5rem,3.5vw,2.4rem)] font-bold leading-[1.1] tracking-tight mb-4 text-[#F8FAFC]">{featured.title}</h2>
                  <p className="text-[14px] text-[#CBD5E1]/55 leading-relaxed mb-5 max-w-lg">{featured.excerpt}</p>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#C96A2B] group-hover:gap-2.5 transition-all">
                    Read article <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="lg:col-span-4 flex justify-center lg:justify-end">
                  <FeaturedIcon size={110} />
                </div>
              </div>
            </button>
          </Reveal>
        </div>
      </section>

      {/* Article count strip */}
      <div className="w-full bg-[#111827] border-y border-white/[0.04] py-4">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[12px] text-[#CBD5E1]/40">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{articles.length} articles published</span>
          </div>
          <span className="text-[11px] text-[#CBD5E1]/25">Lightwave Knowledge Library</span>
        </div>
      </div>

      {/* Article grid */}
      <section className="relative py-16 sm:py-20 bg-[#111827] w-full">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-6">
          <RevealStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" stagger={0.06}>
            {rest.map((a) => {
              const Icon = iconMap[a.category] || Target3D;
              return (
                <button
                  key={a.id}
                  onClick={() => navigate(`article-${a.id}`)}
                  className="group rounded-[20px] border border-white/[0.06] bg-[#1E293B]/30 card-lift flex flex-col w-full text-left overflow-hidden"
                >
                  <img src={a.image} alt={a.title} className="w-full aspect-[16/9] object-cover" loading="lazy" />
                  <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-start justify-between mb-4">
                    <Icon size={36} />
                    <ArrowUpRight className="w-4 h-4 text-[#CBD5E1]/20 group-hover:text-[#C96A2B] transition-colors flex-shrink-0" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#C96A2B] font-semibold mb-2">{a.category}</span>
                  <h3 className="text-[16px] font-semibold text-[#F8FAFC] leading-snug mb-2">{a.title}</h3>
                  <p className="text-[13px] text-[#CBD5E1]/45 leading-relaxed mb-5 flex-grow">{a.excerpt}</p>
                  <div className="flex items-center justify-between text-[11px] text-[#CBD5E1]/30 pt-4 border-t border-white/[0.05]">
                    <span>{a.readTime} read</span>
                    <span className="text-[#C96A2B] font-medium group-hover:translate-x-0.5 transition-transform inline-block">Read →</span>
                  </div>
                  </div>
                </button>
              );
            })}
          </RevealStagger>
        </div>
      </section>
    </div>
  );
}
