import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Bolt3D } from './icons/Icons3D';
import { useRouter, PageKey } from '../router';

const links: { key: PageKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'services', label: 'Services' },
  { key: 'knowledge', label: 'Knowledge' },
  { key: 'about', label: 'About' },
  { key: 'contact', label: 'Contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { page, navigate } = useRouter();
  const go = (p: PageKey) => { navigate(p); setOpen(false); };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-header border-b border-white/[0.06]">
      <nav className="max-w-6xl mx-auto px-5 sm:px-6 h-[72px] flex items-center justify-between w-full">
        <button onClick={() => go('home')} className="flex items-center gap-2.5 flex-shrink-0">
          <Bolt3D size={36} />
          <span className="text-[17px] font-bold tracking-tight text-[#F8FAFC]">Light<span className="text-[#C96A2B]">wave</span></span>
        </button>

        <div className="hidden lg:flex items-center gap-0.5 bg-white/[0.04] rounded-full p-1">
          {links.map((l) => {
            const active = page === l.key;
            return (
              <button key={l.key} onClick={() => go(l.key)} className={`px-4 py-[7px] rounded-full text-[13px] font-medium transition-all ${active ? 'bg-white/10 text-[#F8FAFC] shadow-sm' : 'text-[#CBD5E1]/70 hover:text-[#F8FAFC]'}`}>
                {l.label}
              </button>
            );
          })}
        </div>

        <button onClick={() => go('contact')} className="hidden lg:inline-flex px-5 py-2.5 rounded-full bg-[#14213D] text-[#F8FAFC] text-[13px] font-semibold hover:bg-[#1a2d4d] border border-white/[0.08] active:scale-[0.97] transition-all">
          Start a Project
        </button>

        <button onClick={() => setOpen(!open)} aria-label="Menu" className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 text-[#F8FAFC]">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-white/[0.06] glass-header">
          <div className="px-5 py-4 flex flex-col gap-0.5 max-w-6xl mx-auto">
            {links.map((l) => (
              <button key={l.key} onClick={() => go(l.key)} className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${page === l.key ? 'bg-[#C96A2B]/10 text-[#F8FAFC]' : 'text-[#CBD5E1]/70 hover:bg-white/[0.03]'}`}>
                {l.label}
              </button>
            ))}
            <button onClick={() => go('contact')} className="mt-3 px-5 py-3 rounded-full bg-[#14213D] border border-white/[0.08] text-[#F8FAFC] text-sm font-semibold text-center">
              Start a Project
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
