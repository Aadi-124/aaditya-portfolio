import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { useTheme } from './hooks/useTheme';
import { hero, ui } from './data/data';
import { Hero } from './sections/Hero';
import { PortfolioSections } from './sections/PortfolioSection';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
        {ui('skipToContent', 'Skip to content')}
      </a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        {hero.visible && <Hero />}
        <PortfolioSections />
      </main>
      <Footer />
    </>
  );
}
