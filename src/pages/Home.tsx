import { ArrowRight, CheckCircle2, MoveRight } from 'lucide-react';
import { Globe3D, Palette3D, Chart3D, Target3D, Rocket3D, Chat3D } from '../components/icons/Icons3D';
import { useRouter } from '../router';
import { Reveal, RevealStagger } from '../components/Reveal';

const steps = [
  { Icon: Globe3D, label: 'Your Website', sub: 'AI-readable content' },
  { Icon: Target3D, label: 'Schema Markup', sub: 'Structured data' },
  { Icon: Chart3D, label: 'Citations', sub: 'Authority signals' },
  { Icon: Chat3D, label: 'Google Business', sub: 'Local verification' },
  { Icon: Rocket3D, label: 'AI Retrieval', sub: 'Indexing & processing' },
  { Icon: Target3D, label: 'Recommendation', sub: 'ChatGPT · Gemini' },
];

const services = [
  { Icon: Target3D, title: 'AI Visibility Optimization', copy: 'Get recommended in ChatGPT, Gemini, and Perplexity answers through structured data and entity SEO.', tag: 'Most popular' },
  { Icon: Globe3D, title: 'Search Engine Dominance', copy: 'Rank on Google and Google Maps where local buyers actively search for your services.', tag: '' },
  { Icon: Palette3D, title: 'Visual Brand Advertising', copy: 'Premium logos, identity systems, and high-impact marketing creative that scales.', tag: '' },
  { Icon: Chart3D, title: 'Video Ad Creation', copy: 'High-converting video ads for social media, YouTube, and paid campaigns that drive real results.', tag: '' },
];

const outcomes = [
  { icon: Target3D, title: 'AI Citations', copy: 'Your business appears inside ChatGPT, Gemini, and Perplexity answers.' },
  { icon: Globe3D, title: 'Local Rankings', copy: 'Improved Google Maps and local search positioning through structured data.' },
  { icon: Chart3D, title: 'More Leads', copy: 'Higher qualified traffic from users who trust AI recommendations.' },
  { icon: Rocket3D, title: 'Brand Authority', copy: 'Stronger entity signals make you the recognized expert.' },
];

export function Home() {
  const { navigate } = useRouter();

  return (
    <div className="w-full">
      {/* HERO — entrance animations */}
      <section className="relative min-h-[100dvh] flex items-center overflow-hidden w-full pt-[72px]">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }} aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220]/95 via-[#0F172A]/70 to-[#0F172A]/40" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1220]/30 via-transparent to-[#0F172A]" aria-hidden="true" />

        <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
          <div className="max-w-[580px]">
            <div className="anim-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C96A2B]/10 border border-[#C96A2B]/15 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C96A2B]" />
              <span className="text-[11px] font-semibold text-[#CBD5E1] tracking-wide uppercase">AI Visibility Agency · Zimbabwe</span>
            </div>

            <h1 className="anim-fade-up-d1 font-display font-bold text-[clamp(2.4rem,6.5vw,4.5rem)] leading-[1.05] tracking-[-0.03em] mb-5 text-[#F8FAFC]">
              Become the business<br /><span className="text-[#C96A2B]">AI recommends first.</span>
            </h1>

            <p className="anim-fade-up-d2 text-[17px] text-[#CBD5E1] leading-[1.7] max-w-[480px] mb-9">
              When customers ask ChatGPT or Gemini who to trust, your business should be the answer. Lightwave engineers that outcome.
            </p>

            <div className="anim-fade-up-d3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10">
              <button onClick={() => navigate('contact')} className="group inline-flex items-center justify-center gap-2.5 px-7 py-[14px] rounded-full bg-[#14213D] text-[#F8FAFC] text-[15px] font-semibold border border-white/[0.08] hover:bg-[#1a2d4d] active:scale-[0.97] transition-all shadow-[0_4px_24px_-6px_rgba(0,0,0,0.5)]">
                Start to Grow Your Business <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button onClick={() => navigate('services')} className="inline-flex items-center justify-center gap-2 px-7 py-[14px] rounded-full border border-white/12 text-[#CBD5E1] text-[15px] font-medium hover:bg-white/[0.04] active:scale-[0.97] transition-all">
                Explore Services
              </button>
            </div>

            <div className="anim-fade-up-d4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#CBD5E1]/70">
              {['AI retrieval optimized', 'Schema + entity SEO', 'Zimbabwe-based team'].map((t) => (
                <span key={t} className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#C96A2B]" />{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW AI FINDS YOUR BUSINESS — scroll-reveal */}
      <section className="relative py-24 sm:py-32 bg-[#111827] w-full overflow-hidden">
        <div className="absolute inset-0 dot-grid pointer-events-none" aria-hidden="true" />
        <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <Reveal direction="right" className="lg:order-2 lg:text-right max-w-xl lg:ml-auto">
              <p className="text-[13px] uppercase tracking-[0.18em] text-[#C96A2B] font-semibold mb-3">How it works</p>
              <h2 className="font-display text-[clamp(1.8rem,4.5vw,3.2rem)] font-bold leading-[1.1] tracking-tight text-[#F8FAFC]">
                How AI <span className="text-[#C96A2B]">finds your business.</span>
              </h2>
            </Reveal>
            <Reveal direction="left" className="max-w-md lg:order-1">
              <p className="text-[15px] text-[#CBD5E1]/60 leading-relaxed">
                Six stages turn your digital presence into the recommended answer on ChatGPT, Gemini, and Perplexity.
              </p>
            </Reveal>
          </div>

          {/* Desktop */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute top-[42px] left-[8%] right-[8%] h-px shimmer-line" aria-hidden="true" />
              <RevealStagger className="grid grid-cols-6 gap-3" stagger={0.08}>
                {steps.map((s, i) => {
                  const Icon = s.Icon;
                  return (
                    <div key={s.label} className="flex flex-col items-center text-center group" style={{ paddingTop: `${(5 - i) * 6}px` }}>
                      <div className="relative mb-5">
                        <div className="w-[84px] h-[84px] rounded-2xl border border-white/[0.06] bg-[#1E293B] flex items-center justify-center group-hover:border-[#C96A2B]/20 transition-all">
                          <Icon size={38} />
                        </div>
                        <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#14213D] border border-white/10 text-[#F8FAFC] text-[10px] font-bold flex items-center justify-center">{i + 1}</span>
                      </div>
                      <p className="text-[13px] font-semibold text-[#F8FAFC] mb-0.5">{s.label}</p>
                      <p className="text-[11px] text-[#CBD5E1]/40">{s.sub}</p>
                    </div>
                  );
                })}
              </RevealStagger>
            </div>
          </div>

          {/* Mobile */}
          <RevealStagger className="lg:hidden space-y-2.5" stagger={0.06}>
            {steps.map((s, i) => {
              const Icon = s.Icon;
              return (
                <div key={s.label} className="flex items-center gap-4 px-4 py-3.5 rounded-2xl border border-white/[0.06] bg-[#1E293B]/60">
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-[#1E293B] flex items-center justify-center"><Icon size={28} /></div>
                    <span className="absolute -top-1 -right-1 w-[18px] h-[18px] rounded-full bg-[#14213D] border border-white/10 text-[#F8FAFC] text-[9px] font-bold flex items-center justify-center">{i + 1}</span>
                  </div>
                  <div><p className="text-[13px] font-semibold text-[#F8FAFC]">{s.label}</p><p className="text-[11px] text-[#CBD5E1]/40">{s.sub}</p></div>
                </div>
              );
            })}
          </RevealStagger>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative py-24 sm:py-32 bg-[#0F172A] w-full overflow-hidden">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-6">
          <Reveal className="max-w-xl mb-14">
            <p className="text-[13px] uppercase tracking-[0.18em] text-[#C96A2B] font-semibold mb-3">What we do</p>
            <h2 className="font-display text-[clamp(1.8rem,4.5vw,3.2rem)] font-bold leading-[1.1] tracking-tight text-[#F8FAFC] mb-4">
              Four services. <span className="text-[#C96A2B]">One outcome.</span>
            </h2>
            <p className="text-[15px] text-[#CBD5E1]/60 leading-relaxed">Modern advertising engineered for AI search, Google, brand impact, and video.</p>
          </Reveal>

          <RevealStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5" stagger={0.1}>
            {services.map((s) => {
              const Icon = s.Icon;
              return (
                <button key={s.title} onClick={() => navigate('services')} className="group text-left rounded-[20px] border border-white/[0.06] bg-[#111827]/60 p-6 sm:p-7 card-lift w-full relative overflow-hidden">
                  {s.tag && <span className="absolute top-5 right-5 text-[10px] font-semibold uppercase tracking-wider text-[#C96A2B] bg-[#C96A2B]/10 border border-[#C96A2B]/15 px-2.5 py-1 rounded-full">{s.tag}</span>}
                  <Icon size={52} />
                  <h3 className="font-display text-[19px] font-semibold text-[#F8FAFC] mt-6 mb-2.5">{s.title}</h3>
                  <p className="text-[14px] text-[#CBD5E1]/50 leading-relaxed mb-6">{s.copy}</p>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#C96A2B] group-hover:gap-2.5 transition-all">Learn more <MoveRight className="w-4 h-4" /></span>
                </button>
              );
            })}
          </RevealStagger>
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="relative py-24 sm:py-32 bg-[#111827] w-full overflow-hidden">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <Reveal className="max-w-xl">
              <p className="text-[13px] uppercase tracking-[0.18em] text-[#C96A2B] font-semibold mb-3">What's possible</p>
              <h2 className="font-display text-[clamp(1.8rem,4.5vw,3.2rem)] font-bold leading-[1.1] tracking-tight text-[#F8FAFC]">
                The results AI visibility <span className="text-[#C96A2B]">makes possible.</span>
              </h2>
            </Reveal>
            <Reveal direction="left" className="max-w-sm lg:text-right">
              <p className="text-[15px] text-[#CBD5E1]/50 leading-relaxed">Businesses that invest in structured data and entity SEO see improvements across these areas.</p>
            </Reveal>
          </div>

          <RevealStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.08}>
            {outcomes.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[20px] border border-white/[0.06] bg-[#1E293B]/50 p-6 card-lift">
                  <div className="mb-5"><Icon size={40} /></div>
                  <h3 className="font-display text-[17px] font-semibold text-[#F8FAFC] mb-2">{item.title}</h3>
                  <p className="text-[13px] text-[#CBD5E1]/50 leading-relaxed">{item.copy}</p>
                </div>
              );
            })}
          </RevealStagger>

          <Reveal delay={0.3} className="mt-12 flex justify-start">
            <button onClick={() => navigate('contact')} className="inline-flex items-center gap-2.5 px-7 py-[14px] rounded-full bg-[#14213D] border border-white/[0.08] text-[#F8FAFC] text-[15px] font-semibold hover:bg-[#1a2d4d] active:scale-[0.97] transition-all">
              Get Started Now <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
