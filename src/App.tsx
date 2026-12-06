import { LanguageProvider } from '@/i18n/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { EducationExperience } from '@/components/EducationExperience';
import { Projects } from '@/components/Projects';
import { Journey } from '@/components/Journey';
import { Personal } from '@/components/Personal';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { AnimatedBackground } from '@/components/AnimatedBackground';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen font-sans">
          <AnimatedBackground />
          <Header />
          <main>
            <Hero />
            <About />
            <EducationExperience />
            <Projects />
            <Journey />
            <Personal />
            <Contact />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
