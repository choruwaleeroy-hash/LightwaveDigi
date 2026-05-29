import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

export type PageKey = 'home' | 'services' | 'knowledge' | 'about' | 'contact' | `article-${number}`;

interface RouterCtx {
  page: PageKey;
  navigate: (p: PageKey) => void;
}

const RouterContext = createContext<RouterCtx>({ page: 'home', navigate: () => {} });
export const useRouter = () => useContext(RouterContext);

const staticPages = ['home', 'services', 'knowledge', 'about', 'contact'];

function parseHash(): PageKey {
  const hash = window.location.hash.replace('#', '').replace('/', '');
  if (staticPages.includes(hash)) return hash as PageKey;
  if (hash.startsWith('article-')) return hash as PageKey;
  return 'home';
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<PageKey>(() => (typeof window !== 'undefined' ? parseHash() : 'home'));

  useEffect(() => {
    const onHash = () => {
      setPage(parseHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (p: PageKey) => { window.location.hash = p; };

  return <RouterContext.Provider value={{ page, navigate }}>{children}</RouterContext.Provider>;
}
