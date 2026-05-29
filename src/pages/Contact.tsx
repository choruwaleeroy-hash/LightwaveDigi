import { ArrowRight, Clock, Shield, CheckCircle2 } from 'lucide-react';
import { Phone3D, Chat3D } from '../components/icons/Icons3D';
import { Reveal } from '../components/Reveal';

function buildWhatsAppMessage(d: FormData) {
  const name = d.get('name') || '';
  const phone = d.get('phone') || '';
  const business = d.get('business') || '';
  const service = d.get('service') || '';
  const message = d.get('message') || '';

  const lines = [
    '',
    '⚡ *LIGHTWAVE DIGITAL AGENCY*',
    '━━━━━━━━━━━━━━━━━━',
    '📋 _New Inquiry Received_',
    '━━━━━━━━━━━━━━━━━━',
    '',
    '         👤 *CLIENT DETAILS*',
    '',
    `     *Name:*         ${name}`,
    `     *Phone:*       ${phone}`,
    `     *Business:*   ${business}`,
    '',
    '━━━━━━━━━━━━━━━━━━',
    '',
    '         🎯 *SERVICE INTEREST*',
    '',
    `               ${service}`,
    '',
    '━━━━━━━━━━━━━━━━━━',
    '',
    '         💬 *PROJECT DETAILS*',
    '',
    `     ${message}`,
    '',
    '━━━━━━━━━━━━━━━━━━',
    '',
    '     📍 _Sent from lightwave.agency_',
    '     ⏱️ _Please respond within 24hrs_',
    '',
    '━━━━━━━━━━━━━━━━━━',
    '⚡ lightwave.agency',
  ];

  return lines.join('\n');
}

export function Contact() {
  return (
    <div className="w-full">
      <section className="relative pt-32 sm:pt-40 pb-12 w-full bg-[#111827]">
        <div className="absolute inset-0 dot-grid pointer-events-none" aria-hidden="true" />
        <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-6 text-center">
          <Reveal>
            <p className="text-[13px] uppercase tracking-[0.18em] text-[#C96A2B] font-semibold mb-3">Contact</p>
            <h1 className="font-display font-bold text-[clamp(2rem,6vw,3.8rem)] leading-[1.05] tracking-[-0.02em] mb-5 text-[#F8FAFC]">Let's make your business <span className="text-[#C96A2B]">impossible to ignore.</span></h1>
            <p className="text-[15px] text-[#CBD5E1]/60 max-w-xl mx-auto">Start with an AI visibility audit. We'll respond within one business day.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-wrap justify-center gap-2.5 mt-8">
              {[
                { icon: Clock, text: '24hr response', color: 'text-[#C96A2B]' },
                { icon: Shield, text: 'No contracts', color: 'text-[#CBD5E1]/60' },
                { icon: CheckCircle2, text: 'Audit included', color: 'text-[#C96A2B]' },
              ].map((b) => (
                <span key={b.text} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/[0.06] text-[12px] text-[#CBD5E1]/70">
                  <b.icon className={`w-3.5 h-3.5 ${b.color}`} />{b.text}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 bg-[#0F172A] w-full">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-6">
          <Reveal direction="scale">
            <div className="rounded-[24px] border border-white/[0.06] bg-[#111827]/60 p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2 mb-6">
                    <span className="w-2 h-2 rounded-full bg-[#C96A2B]" />
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#C96A2B] font-semibold">Request your audit</span>
                  </div>
                  <h2 className="font-display text-[clamp(1.5rem,3.5vw,2.2rem)] font-bold leading-[1.1] mb-4 text-[#F8FAFC]">Tell us about your business.</h2>
                  <p className="text-[14px] text-[#CBD5E1]/55 leading-relaxed mb-8">Fill in your details and we'll get back to you with a tailored AI visibility audit for your business.</p>
                  <div className="space-y-4">
                    <a href="https://wa.me/263783039411" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3.5 group">
                      <Chat3D size={40} />
                      <div><p className="text-[10px] uppercase tracking-wider text-[#CBD5E1]/30 font-semibold">WhatsApp</p><p className="text-[13px] text-[#CBD5E1]/70 group-hover:text-[#C96A2B] transition-colors">+263 78 303 9411</p></div>
                    </a>
                    <a href="tel:+263783039411" className="flex items-center gap-3.5 group">
                      <Phone3D size={40} />
                      <div><p className="text-[10px] uppercase tracking-wider text-[#CBD5E1]/30 font-semibold">Phone · Zimbabwe</p><p className="text-[13px] text-[#CBD5E1]/70 group-hover:text-[#C96A2B] transition-colors">+263 78 303 9411</p></div>
                    </a>
                  </div>
                  <div className="mt-8 pt-8 border-t border-white/[0.06]">
                    <p className="text-[10px] uppercase tracking-wider text-[#CBD5E1]/30 font-semibold mb-1.5">Office</p>
                    <p className="text-[13px] text-[#CBD5E1]/55">Harare, Zimbabwe</p>
                    <p className="text-[11px] text-[#CBD5E1]/30 mt-1">Remote · Worldwide</p>
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const d = new FormData(e.currentTarget as HTMLFormElement);
                    const msg = buildWhatsAppMessage(d);
                    window.open(`https://wa.me/263783039411?text=${encodeURIComponent(msg)}`, '_blank');
                  }}
                  className="lg:col-span-7 rounded-[20px] border border-white/[0.06] bg-[#1E293B]/40 p-6 sm:p-7 w-full"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div><label className="block text-[10px] uppercase tracking-wider text-[#CBD5E1]/35 mb-2 font-semibold">Full Name *</label><input name="name" required type="text" placeholder="Your full name" className="w-full bg-[#0F172A]/60 border border-white/[0.08] rounded-xl px-4 py-3 text-[13px] text-[#F8FAFC] placeholder-[#CBD5E1]/30 focus:border-[#C96A2B]/50 focus:outline-none transition-colors" /></div>
                    <div><label className="block text-[10px] uppercase tracking-wider text-[#CBD5E1]/35 mb-2 font-semibold">Phone Number *</label><input name="phone" required type="tel" placeholder="+263 7X XXX XXXX" className="w-full bg-[#0F172A]/60 border border-white/[0.08] rounded-xl px-4 py-3 text-[13px] text-[#F8FAFC] placeholder-[#CBD5E1]/30 focus:border-[#C96A2B]/50 focus:outline-none transition-colors" /></div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div><label className="block text-[10px] uppercase tracking-wider text-[#CBD5E1]/35 mb-2 font-semibold">Business Name</label><input name="business" type="text" placeholder="Your business" className="w-full bg-[#0F172A]/60 border border-white/[0.08] rounded-xl px-4 py-3 text-[13px] text-[#F8FAFC] placeholder-[#CBD5E1]/30 focus:border-[#C96A2B]/50 focus:outline-none transition-colors" /></div>
                    <div><label className="block text-[10px] uppercase tracking-wider text-[#CBD5E1]/35 mb-2 font-semibold">Interested in</label><select name="service" className="w-full bg-[#0F172A]/60 border border-white/[0.08] rounded-xl px-4 py-3 text-[13px] text-[#F8FAFC] focus:border-[#C96A2B]/50 focus:outline-none transition-colors"><option>AI Visibility Audit</option><option>AI Visibility Optimization</option><option>Search Engine Dominance</option><option>Visual Brand Advertising</option><option>Video Ad Creation</option><option>General Consultation</option></select></div>
                  </div>
                  <div className="mb-5"><label className="block text-[10px] uppercase tracking-wider text-[#CBD5E1]/35 mb-2 font-semibold">Tell us about your project *</label><textarea name="message" required rows={4} placeholder="What are you building? What does growth look like for you?" className="w-full bg-[#0F172A]/60 border border-white/[0.08] rounded-xl px-4 py-3 text-[13px] text-[#F8FAFC] placeholder-[#CBD5E1]/30 focus:border-[#C96A2B]/50 focus:outline-none transition-colors resize-none" /></div>
                  <button type="submit" className="group w-full inline-flex items-center justify-center gap-2 px-6 py-[14px] rounded-full bg-[#14213D] border border-white/[0.08] text-[#F8FAFC] text-[14px] font-semibold hover:bg-[#1a2d4d] active:scale-[0.98] transition-all">
                    Get Started Now <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                  <p className="text-[11px] text-[#CBD5E1]/30 text-center mt-4">We respond within 24 hours.</p>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative py-16 bg-[#111827] w-full">
        <div className="w-full max-w-4xl mx-auto px-5 sm:px-6">
          <Reveal>
            <h2 className="font-display text-[18px] sm:text-[20px] font-bold mb-6 text-center text-[#F8FAFC]">Common questions</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {[
                { q:'How much does an engagement cost?', a:'Every project is scoped to your goals. We propose clear, fixed-fee engagements — no surprises.' },
                { q:'How long until I see results?', a:'Most clients see AI visibility improvements in 8–12 weeks. Full results compound over 3–6 months.' },
                { q:'Do you work outside Zimbabwe?', a:'Yes. We serve clients across Africa and globally with remote-first communication.' },
                { q:'Do I need a long-term contract?', a:'No. We work in fixed-scope engagements. Clients stay because results compound.' },
              ].map((f) => (
                <div key={f.q} className="rounded-[16px] border border-white/[0.06] bg-[#1E293B]/40 p-5 card-lift">
                  <p className="text-[13px] font-semibold text-[#F8FAFC] mb-1.5">{f.q}</p>
                  <p className="text-[12px] text-[#CBD5E1]/45 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
