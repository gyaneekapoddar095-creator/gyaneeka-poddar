import { useState, useEffect } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { OurStoryPage } from './pages/OurStoryPage';
import { CoffeeFoodPage } from './pages/CoffeeFoodPage';
import { OurCoffeePage } from './pages/OurCoffeePage';
import { CafeExperiencePage } from './pages/CafeExperiencePage';
import { JournalPage } from './pages/JournalPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageId[] = [
  'home',
  'story',
  'menu',
  'coffee',
  'experience',
  'journal',
  'contact',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [pendingArticleId, setPendingArticleId] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const next = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(next)) {
        setActivePage(next);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page: PageId) => {
    setActivePage(page);
    if (page !== 'journal') {
      setPendingArticleId(null);
    }
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openArticleFromHome = (articleId: string) => {
    setPendingArticleId(articleId);
    setActivePage('journal');
    window.location.hash = 'journal';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F3EBDD] text-[#493326]">
        <Navbar activePage={activePage} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {activePage === 'home' && (
                <HomePage
                  onNavigate={navigate}
                  onOpenArticle={openArticleFromHome}
                />
              )}
              {activePage === 'story' && <OurStoryPage onNavigate={navigate} />}
              {activePage === 'menu' && <CoffeeFoodPage />}
              {activePage === 'coffee' && <OurCoffeePage />}
              {activePage === 'experience' && <CafeExperiencePage />}
              {activePage === 'journal' && (
                <JournalPage
                  initialArticleId={pendingArticleId}
                  onClearInitialArticle={() => setPendingArticleId(null)}
                />
              )}
              {activePage === 'contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
