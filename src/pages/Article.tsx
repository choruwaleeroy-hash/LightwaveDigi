import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { useRouter } from '../router';
import { articles } from '../data/articles';
import { Reveal } from '../components/Reveal';
import { Target3D, Chat3D, Globe3D, Rocket3D, Chart3D } from '../components/icons/Icons3D';

const iconMap: Record<string, typeof Target3D> = {
  'AI Visibility': Target3D, 'AI Search': Chat3D, 'SEO Strategy': Globe3D,
  'AI Systems': Rocket3D, 'Web Structure': Chart3D, 'Small Business': Target3D,
  'Zimbabwe': Globe3D, 'Future of Search': Rocket3D,
};

export function Article({ id }: { id: number }) {
  const { navigate } = useRouter();
  const article = articles.find((a) => a.id === id);
  const nextArticle = articles.find((a) => a.id === id + 1) || articles[0];
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      setProgress(Math.min(pct, 100));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!article) {
    return (
      <div className="w-full pt-40 pb-20 text-center">
        <p className="text-[#CBD5E1]/60">Article not found.</p>
        <button onClick={() => navigate('knowledge')} className="mt-4 text-[#C96A2B] text-sm">← Back to Knowledge</button>
      </div>
    );
  }

  const Icon = iconMap[article.category] || Target3D;

  return (
    <div className="w-full">
      {/* Reading progress bar */}
      <div className="fixed top-[72px] left-0 right-0 z-40 h-[2px] bg-white/[0.03]">
        <div className="h-full bg-[#C96A2B] transition-[width] duration-100" style={{ width: `${progress}%` }} />
      </div>

      {/* Hero */}
      <section className="relative pt-32 sm:pt-40 pb-14 w-full bg-[#111827] overflow-hidden">
        <div className="absolute inset-0 dot-grid pointer-events-none opacity-60" aria-hidden="true" />
        <div className="absolute top-20 right-[10%] opacity-[0.03] pointer-events-none" aria-hidden="true">
          <Icon size={320} />
        </div>

        <div className="relative w-full max-w-3xl mx-auto px-5 sm:px-6">
          <Reveal>
            <button onClick={() => navigate('knowledge')} className="inline-flex items-center gap-2 text-[13px] text-[#C96A2B] hover:text-[#d4783a] transition-colors mb-10 group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" /> Back to Knowledge
            </button>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C96A2B]/10 border border-[#C96A2B]/15 text-[11px] uppercase tracking-[0.15em] text-[#C96A2B] font-semibold">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[#CBD5E1]/40">
                <Clock className="w-3 h-3" /> {article.readTime} read
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="font-display font-bold text-[clamp(1.8rem,5vw,3.2rem)] leading-[1.08] tracking-[-0.02em] text-[#F8FAFC] mb-6">
              {article.title}
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="text-[16px] text-[#CBD5E1]/55 leading-relaxed max-w-xl mb-10">
              {article.excerpt}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="flex items-center gap-4 pb-2">
              <div className="w-10 h-10 rounded-full bg-[#14213D] border border-white/[0.08] flex items-center justify-center">
                <Icon size={22} />
              </div>
              <div>
                <p className="text-[13px] text-[#F8FAFC] font-medium">Lightwave Digital Agency</p>
                <p className="text-[11px] text-[#CBD5E1]/35">Harare, Zimbabwe · 2026</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Article hero image */}
      <Reveal direction="scale">
        <div className="w-full max-w-4xl mx-auto px-5 sm:px-6 -mt-2 mb-0">
          <img src={article.image} alt={article.title} className="w-full rounded-[20px] border border-white/[0.06] object-cover aspect-[21/9]" loading="lazy" />
        </div>
      </Reveal>

      {/* Gradient divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C96A2B]/20 to-transparent mt-8" />

      {/* Article body */}
      <section className="relative py-14 sm:py-20 bg-[#0F172A] w-full">
        <div className="w-full max-w-3xl mx-auto px-5 sm:px-6">
          <div className="space-y-7">
            {article.content.map((paragraph, i) => (
              <Reveal key={i} delay={0}>
                <p className="text-[16px] sm:text-[17px] text-[#CBD5E1]/80 leading-[1.9] tracking-[0.005em]">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Next article */}
      {nextArticle && nextArticle.id !== article.id && (
        <section className="relative py-14 bg-[#111827] w-full border-t border-white/[0.04]">
          <div className="w-full max-w-3xl mx-auto px-5 sm:px-6">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#CBD5E1]/30 font-semibold mb-4">Next article</p>
              <button
                onClick={() => navigate(`article-${nextArticle.id}`)}
                className="group w-full text-left rounded-[20px] border border-white/[0.06] bg-[#1E293B]/30 p-6 sm:p-7 card-lift flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#C96A2B] font-semibold mb-1.5 block">{nextArticle.category}</span>
                  <h3 className="text-[17px] sm:text-[19px] font-semibold text-[#F8FAFC] leading-snug">{nextArticle.title}</h3>
                </div>
                <ArrowRight className="w-5 h-5 text-[#CBD5E1]/30 group-hover:text-[#C96A2B] group-hover:translate-x-1 transition-all flex-shrink-0" />
              </button>
            </Reveal>
          </div>
        </section>
      )}
    </div>
  );
}
