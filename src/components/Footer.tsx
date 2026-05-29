import { Bolt3D, Mail3D, Phone3D } from './icons/Icons3D';
import { useRouter, PageKey } from '../router';

function IgIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>;
}
function LiIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>;
}
function TwIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
}
function FbIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>;
}

const socials = [
  { Icon: IgIcon, href: 'https://www.instagram.com/agencylightwave/', label: 'Instagram' },
  { Icon: LiIcon, href: 'https://www.linkedin.com/in/lightwave-creative-207635412', label: 'LinkedIn' },
  { Icon: TwIcon, href: 'https://x.com/agencylightwave', label: 'X (Twitter)' },
  { Icon: FbIcon, href: 'https://www.facebook.com/profile.php?id=61590228071199', label: 'Facebook' },
];

export function Footer() {
  const { navigate } = useRouter();
  const go = (p: PageKey) => navigate(p);

  return (
    <footer className="relative bg-[#0B1220] pt-20 sm:pt-24 pb-24 sm:pb-14 w-full overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 pb-12 border-b border-white/[0.06] mb-10">
          {/* Brand + socials */}
          <div className="col-span-2 md:col-span-1">
            <button onClick={() => go('home')} className="inline-flex items-center gap-2 mb-5">
              <Bolt3D size={32} />
              <span className="text-[16px] font-bold text-[#F8FAFC]">Light<span className="text-[#C96A2B]">wave</span></span>
            </button>
            <p className="text-[13px] text-[#CBD5E1]/40 leading-relaxed max-w-[260px] mb-6">Zimbabwe-based specialists in AI visibility, structured data, and modern advertising.</p>

            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-[#CBD5E1]/40 hover:text-[#C96A2B] hover:border-[#C96A2B]/25 hover:bg-[#C96A2B]/[0.06] transition-all"
                >
                  <s.Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Pages */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#C96A2B] font-semibold mb-4">Pages</p>
            <ul className="space-y-2.5 text-[13px]">
              {(['services','knowledge','about','contact'] as PageKey[]).map((k) => (
                <li key={k}><button onClick={() => go(k)} className="text-[#CBD5E1]/40 hover:text-[#F8FAFC] transition-colors capitalize">{k}</button></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#C96A2B] font-semibold mb-4">Services</p>
            <ul className="space-y-2.5 text-[13px]">
              <li><button onClick={() => go('services')} className="text-[#CBD5E1]/40 hover:text-[#F8FAFC] transition-colors">AI Visibility</button></li>
              <li><button onClick={() => go('services')} className="text-[#CBD5E1]/40 hover:text-[#F8FAFC] transition-colors">Search Engine</button></li>
              <li><button onClick={() => go('services')} className="text-[#CBD5E1]/40 hover:text-[#F8FAFC] transition-colors">Brand Advertising</button></li>
              <li><button onClick={() => go('services')} className="text-[#CBD5E1]/40 hover:text-[#F8FAFC] transition-colors">Video Ads</button></li>
            </ul>
          </div>

          {/* Contact + Follow */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#C96A2B] font-semibold mb-4">Contact</p>
            <ul className="space-y-3 text-[13px]">
              <li className="flex items-center gap-2 text-[#CBD5E1]/40"><Mail3D size={24} /><a href="mailto:lightwavecreativ@gmail.com" className="hover:text-[#F8FAFC] break-all transition-colors">lightwavecreativ@gmail.com</a></li>
              <li className="flex items-center gap-2 text-[#CBD5E1]/40"><Phone3D size={24} /><a href="tel:+263783039411" className="hover:text-[#F8FAFC] transition-colors">+263 78 303 9411</a></li>
              <li className="text-[11px] text-[#CBD5E1]/25 pt-1">Harare, Zimbabwe · Remote</li>
            </ul>

            <div className="mt-5 pt-4 border-t border-white/[0.04]">
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#C96A2B] font-semibold mb-3">Follow us</p>
              <ul className="space-y-2 text-[13px]">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#CBD5E1]/40 hover:text-[#F8FAFC] transition-colors">
                      <s.Icon className="w-3.5 h-3.5" /> {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#CBD5E1]/30">
          <p>© {new Date().getFullYear()} Lightwave Digital Agency</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-[#F8FAFC] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#F8FAFC] transition-colors">Terms</a>
            <div className="hidden sm:flex items-center gap-2 ml-2 pl-4 border-l border-white/[0.06]">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="text-[#CBD5E1]/25 hover:text-[#C96A2B] transition-colors">
                  <s.Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
