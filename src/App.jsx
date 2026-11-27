import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './sections/Navbar';
import Footer from './sections/Footer';
import Home from './pages/Home';
import Work from './pages/Work';
import Services from './pages/Services';
import ExperiencePage from './pages/ExperiencePage';
import Contact from './pages/Contact';
import { tabs } from './data/site';

const pages = {
  home: Home,
  work: Work,
  services: Services,
  experience: ExperiencePage,
  contact: Contact,
};

function tabFromHash() {
  const h = window.location.hash.replace('#', '');
  return pages[h] ? h : 'home';
}

export default function App() {
  const [tab, setTab] = useState(tabFromHash);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  // tombol back/forward browser ikut ganti tab
  useEffect(() => {
    const onHash = () => setTab(tabFromHash());
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
    };
  }, []);

  const go = (id) => {
    if (!pages[id]) return;
    if (id !== tab) window.history.pushState(null, '', `#${id}`);
    setTab(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const Page = pages[tab];

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <div className="page">
        <Navbar tabs={tabs} active={tab} onChange={go} dark={tab === 'home'} />
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={() => ScrollTrigger.refresh()}
            >
              <Page go={go} />
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer tabs={tabs} go={go} />
      </div>
    </>
  );
}
