import { Check } from 'lucide-react';
import { Globe3D, Palette3D, Target3D, Rocket3D, Chart3D } from '../components/icons/Icons3D';
import { Reveal, RevealStagger } from '../components/Reveal';

const services = [
  { Icon: Target3D, kicker: '01', title: 'AI Visibility Optimization', tagline: 'Become the recommended answer on ChatGPT, Gemini, and Perplexity.', description: 'We structure your business so modern AI systems can retrieve, cite, and recommend you when users ask related questions.', image: '/images/svc-ai-visibility.jpg', outcomes: ['Your business is cited by ChatGPT, Gemini, and Perplexity','You appear in Google AI Overviews for high-intent queries','Clear, machine-readable entity definition across the web','Measurable increase in AI-sourced leads and traffic'], deliverables: ['Entity SEO audit and Knowledge Graph positioning','Full schema markup implementation','AI-readable content architecture','Citation engineering across 25+ directories','AI visibility tracking dashboard'], process: [{ s:'Discovery', d:'Audit how AI models currently see your business.' },{ s:'Foundation', d:'Establish your entity across Knowledge Graph.' },{ s:'Schema', d:'Embed JSON-LD markup on every key page.' },{ s:'Citations', d:'Build consistent, authoritative citations.' },{ s:'Monitor', d:'Track citations and compound visibility.' }] },
  { Icon: Globe3D, kicker: '02', title: 'Search Engine Dominance', tagline: 'Rank #1 on Google and Google Maps where buyers search.', description: 'Traditional SEO that compounds into AI visibility. We position your business at the top of Google Search and Maps.', image: '/images/svc-search-engine.jpg', outcomes: ['Top-3 Google rankings for high-value keywords','Google Maps local pack dominance','Higher qualified organic traffic and calls','Reviews and authority that feed AI recommendations'], deliverables: ['Technical SEO and Core Web Vitals audit','Google Business Profile optimization','Local keyword strategy and on-page SEO','Review acquisition and reputation management','Monthly ranking reports'], process: [{ s:'Audit', d:'Full technical and local SEO diagnostic.' },{ s:'Fix', d:'Resolve technical debt hurting rankings.' },{ s:'Optimize', d:'On-page and GBP optimization.' },{ s:'Authority', d:'Citations, reviews, quality backlinks.' },{ s:'Scale', d:'Compound with ongoing content.' }] },
  { Icon: Palette3D, kicker: '03', title: 'Visual Brand Advertising', tagline: 'Premium brand systems that make you impossible to ignore.', description: 'We design premium logos, complete identity systems, and high-impact marketing posters that work on every screen.', image: '/images/svc-brand.jpg', outcomes: ['A logo and identity that feels premium at scale','Brand system ready for web, social, print, AI','Marketing posters and creative that convert','Consistent presence across every channel'], deliverables: ['Premium logo design with variants','Full brand identity system','Brand guidelines document','Marketing poster and ad packages','Social media templates and kits'], process: [{ s:'Discovery', d:'Understand market, audience, competitors.' },{ s:'Direction', d:'Define strategy and visual direction.' },{ s:'Design', d:'Create logo and identity concepts.' },{ s:'System', d:'Expand into full brand system.' },{ s:'Launch', d:'Deliver production-ready assets.' }] },
  { Icon: Chart3D, kicker: '04', title: 'Video Ad Creation', tagline: 'High-converting video ads that capture attention and drive results.', description: 'We produce scroll-stopping video advertisements for social media, YouTube, and paid campaigns — cinematic quality engineered for conversions.', image: '/images/svc-brand.jpg', outcomes: ['Scroll-stopping video ads for social media','Higher engagement and conversion rates','Professional production quality at scale','Content that performs across all platforms'], deliverables: ['Concept development and scripting','Professional video production','Motion graphics and editing','Platform-optimized formatting (Reels, Shorts, Stories)','Performance-ready ad variations'], process: [{ s:'Brief', d:'Understand your goals, audience, and message.' },{ s:'Script', d:'Develop compelling hooks and narratives.' },{ s:'Produce', d:'Film and create motion graphics.' },{ s:'Edit', d:'Post-production, color, and sound.' },{ s:'Deliver', d:'Platform-optimized exports and variations.' }] },
];

export function Services() {
  return (
    <div className="w-full">
      <section className="relative pt-32 sm:pt-40 pb-16 w-full overflow-hidden bg-[#111827]">
        <div className="absolute inset-0 dot-grid pointer-events-none" aria-hidden="true" />
        <Reveal className="relative w-full max-w-6xl mx-auto px-5 sm:px-6">
          <p className="text-[13px] uppercase tracking-[0.18em] text-[#C96A2B] font-semibold mb-3">Services</p>
          <h1 className="font-display font-bold text-[clamp(2rem,6vw,3.8rem)] leading-[1.05] tracking-[-0.02em] mb-5 max-w-3xl text-[#F8FAFC]">Four services. <span className="text-[#C96A2B]">One measurable outcome.</span></h1>
          <p className="text-[15px] text-[#CBD5E1]/60 max-w-xl">Modern advertising engineered for AI search, traditional search, brand impact, and video.</p>
        </Reveal>
      </section>

      {services.map((s, idx) => {
        const Icon = s.Icon;
        return (
          <section key={s.title} className={`relative py-20 sm:py-28 w-full overflow-hidden ${idx % 2 === 0 ? 'bg-[#0F172A]' : 'bg-[#111827]'}`}>
            <div className="w-full max-w-6xl mx-auto px-5 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
                <Reveal direction="right" className="lg:col-span-5">
                  <div className="lg:sticky lg:top-28">
                    <div className="flex items-center gap-3 mb-5"><Icon size={44} /><span className="text-[11px] uppercase tracking-[0.2em] text-[#C96A2B] font-semibold">{s.kicker}</span></div>
                    <h2 className="font-display text-[clamp(1.6rem,4vw,2.8rem)] font-bold leading-[1.1] tracking-tight mb-3 text-[#F8FAFC]">{s.title}</h2>
                    <p className="text-[15px] text-[#C96A2B] font-medium mb-3">{s.tagline}</p>
                    <p className="text-[14px] text-[#CBD5E1]/55 leading-relaxed mb-6">{s.description}</p>
                    <img src={s.image} alt={s.title} className="w-full rounded-[16px] border border-white/[0.06] object-cover aspect-[16/10]" loading="lazy" />
                  </div>
                </Reveal>
                <div className="lg:col-span-7">
                  <RevealStagger className="space-y-5" stagger={0.1}>
                    {[
                      { title: 'Business outcomes', icon: <Target3D size={22} />, items: s.outcomes, type: 'check' as const },
                      { title: 'Deliverables', icon: <Rocket3D size={22} />, items: s.deliverables, type: 'dot' as const },
                    ].map((block) => (
                      <div key={block.title} className="rounded-[20px] border border-white/[0.06] bg-[#1E293B]/50 p-6 sm:p-7 card-lift">
                        <h3 className="text-[15px] font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">{block.icon} {block.title}</h3>
                        <ul className="space-y-2.5">{block.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#CBD5E1]/65">
                            {block.type === 'check' ? <Check className="w-4 h-4 text-[#C96A2B] mt-0.5 flex-shrink-0" /> : <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#C96A2B] flex-shrink-0" />}
                            {item}
                          </li>
                        ))}</ul>
                      </div>
                    ))}
                    <div className="rounded-[20px] border border-white/[0.06] bg-[#1E293B]/50 p-6 sm:p-7 card-lift">
                      <h3 className="text-[15px] font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2"><Chart3D size={22} /> Process</h3>
                      <div className="space-y-3">{s.process.map((p,i) => (
                        <div key={p.s} className="flex gap-3 items-start">
                          <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#14213D] border border-white/10 text-[#F8FAFC] text-[11px] font-bold flex items-center justify-center">{i+1}</span>
                          <div className="pt-0.5"><p className="text-[13px] font-semibold text-[#F8FAFC]">{p.s}</p><p className="text-[12px] text-[#CBD5E1]/45 mt-0.5">{p.d}</p></div>
                        </div>
                      ))}</div>
                    </div>
                  </RevealStagger>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
