import { Rocket3D, Target3D } from '../components/icons/Icons3D';
import { Reveal, RevealStagger } from '../components/Reveal';

const beliefs = [
  { title: 'Entities over keywords', copy: 'AI models reason about entities, not keywords. We build your business as a recognized entity.' },
  { title: 'Structure over volume', copy: 'One perfectly structured page outperforms a hundred keyword-stuffed ones.' },
  { title: 'Citations over links', copy: 'Modern AI values authoritative citations more than traditional backlinks.' },
  { title: 'Outcomes over output', copy: 'We measure leads, rankings, and revenue — not deliverables.' },
];

export function About() {
  return (
    <div className="w-full">
      <section className="relative pt-32 sm:pt-40 pb-16 w-full overflow-hidden bg-[#111827]">
        <div className="absolute inset-0 dot-grid pointer-events-none" aria-hidden="true" />
        <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-6">
          <Reveal direction="left" className="flex justify-end">
            <div className="max-w-2xl text-left lg:text-right">
              <p className="text-[13px] uppercase tracking-[0.18em] text-[#C96A2B] font-semibold mb-3">About Lightwave</p>
              <h1 className="font-display font-bold text-[clamp(2rem,6vw,3.8rem)] leading-[1.05] tracking-[-0.02em] mb-5 text-[#F8FAFC]">Building the future of <span className="text-[#C96A2B]">AI-first advertising.</span></h1>
              <p className="text-[15px] text-[#CBD5E1]/60 leading-relaxed">A Zimbabwe-based digital agency making businesses discoverable and recommended by AI systems.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative py-20 sm:py-28 bg-[#0F172A] w-full">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal direction="right" className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Rocket3D size={52} />
                <h2 className="font-display text-[clamp(1.6rem,4vw,2.6rem)] font-bold leading-[1.1] tracking-tight mt-5 mb-4 text-[#F8FAFC]">Our mission</h2>
                <p className="text-[16px] text-[#C96A2B] font-medium leading-relaxed">To make every business — regardless of size or budget — AI-discoverable, AI-citable, and AI-recommended.</p>
              </div>
            </Reveal>
            <Reveal delay={0.15} className="lg:col-span-7 space-y-5 text-[15px] text-[#CBD5E1]/65 leading-[1.75]">
              <p>The next decade of growth belongs to businesses that are structured, cited, and authored for AI.</p>
              <p>Lightwave exists to give small businesses in Zimbabwe, across Africa, and globally the same digital firepower as the enterprises they compete against.</p>
              <p>Every engagement is measured against one outcome: <span className="text-[#F8FAFC] font-medium">your business becoming the recommended answer</span>.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28 bg-[#111827] w-full">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-6">
          <Reveal direction="scale">
            <div className="rounded-[24px] border border-white/[0.06] bg-[#1E293B]/40 p-7 sm:p-10 lg:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
                  <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-[20px] overflow-hidden border border-white/10 shadow-[0_8px_30px_-8px_rgba(0,0,0,0.4)] mb-6">
                    <img src="/images/founder.jpg" alt="Leeroy Tinashe Choruwa — Founder of Lightwave" className="w-full h-full object-cover object-top" />
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C96A2B] font-semibold mb-1">Founder & CEO</p>
                  <h3 className="font-display text-[22px] font-bold text-[#F8FAFC] mb-1">Leeroy Tinashe Choruwa</h3>
                  <p className="text-[13px] text-[#C96A2B]">AI Visibility Strategist</p>
                  <p className="text-[12px] text-[#CBD5E1]/30 mt-1">Harare, Zimbabwe</p>
                </div>
                <div className="lg:col-span-8 space-y-4 text-[15px] text-[#CBD5E1]/65 leading-[1.75]">
                  <p>Lightwave was founded by Leeroy Tinashe Choruwa in 2026, a Zimbabwean digital strategist focused on advertising, AI visibility, and modern business growth.</p>
                  <p>After observing how millions of people were beginning to use AI platforms like ChatGPT and Gemini not only for information, but also to discover businesses, compare services, and make buying decisions, Leeroy recognized a major shift in how customers search online.</p>
                  <p>He realized that many small businesses were becoming invisible in this new AI-driven internet because their websites, branding, and online presence were not structured for AI discovery.</p>
                  <p>That insight led to the creation of Lightwave — a digital agency focused on helping businesses become visible, trusted, and recommended across AI-powered search platforms through AI visibility optimization, structured digital presence, and modern advertising strategies designed for the future of online discovery.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative py-20 sm:py-28 bg-[#0F172A] w-full">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-6">
          <Reveal direction="left" className="flex justify-end mb-12">
            <div className="max-w-md text-right">
              <h2 className="font-display text-[clamp(1.5rem,3.5vw,2.2rem)] font-bold text-[#F8FAFC] mb-2">What we believe</h2>
              <p className="text-[14px] text-[#CBD5E1]/45">The principles that shape every engagement.</p>
            </div>
          </Reveal>
          <RevealStagger className="grid grid-cols-1 sm:grid-cols-2 gap-4" stagger={0.08}>
            {beliefs.map((b) => (
              <div key={b.title} className="rounded-[20px] border border-white/[0.06] bg-[#1E293B]/40 p-6 flex gap-4 card-lift">
                <Target3D size={34} />
                <div><h3 className="text-[15px] font-semibold text-[#F8FAFC] mb-1.5">{b.title}</h3><p className="text-[13px] text-[#CBD5E1]/50 leading-relaxed">{b.copy}</p></div>
              </div>
            ))}
          </RevealStagger>
        </div>
      </section>
    </div>
  );
}
