import { RouterProvider, useRouter } from './router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Knowledge } from './pages/Knowledge';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Article } from './pages/Article';

function PageRenderer() {
  const { page } = useRouter();
  if (page.startsWith('article-')) {
    const id = parseInt(page.replace('article-', ''), 10);
    return <Article id={id} />;
  }
  switch (page) {
    case 'services': return <Services />;
    case 'knowledge': return <Knowledge />;
    case 'about': return <About />;
    case 'contact': return <Contact />;
    default: return <Home />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <main className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#0F172A] text-[#F8FAFC]">
        <Header />
        <PageRenderer />
        <Footer />
        <FloatingButtons />
      </main>
    </RouterProvider>
  );
}
