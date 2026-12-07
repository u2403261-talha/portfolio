import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { FocusBand } from '../components/FocusBand';
import { Projects } from '../components/Projects';
import { Services } from '../components/Services';
import { Skills } from '../components/Skills';
import { Education } from '../components/Education';
import { Resume } from '../components/Resume';
import { Contact } from '../components/Contact';
import { personalInfo } from '../data/personal';
import { useUI } from '../context/UIContext';

export function Home() {
  const location = useLocation();
  const { scrollToElement, resetScrollImmediate } = useUI();

  useEffect(() => {
    document.title = `${personalInfo.name} — Software & Full-Stack Developer`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Personal developer portfolio of Talha Rafiq, a Computer Science Engineering student focused on software engineering and full-stack web development.'
      );
    }
  }, []);

  useEffect(() => {
    if (!location.hash) {
      resetScrollImmediate();
      return;
    }
    const id = location.hash.replace('#', '');
    const timer = window.setTimeout(() => {
      scrollToElement(id);
    }, 100);
    return () => window.clearTimeout(timer);
  }, [location.hash, scrollToElement, resetScrollImmediate]);

  return (
    <>
      <Hero />
      <About />
      <FocusBand />
      <Projects />
      <Services />
      <Skills />
      <Education />
      <Resume />
      <Contact />
    </>
  );
}
