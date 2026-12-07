import { useEffect, useState } from 'react';

/**
 * Tracks which section ID is currently active in the viewport for navbar indication.
 */
export function useActiveSection(sectionIds: string[], enabled: boolean = true): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');

  useEffect(() => {
    if (!enabled || sectionIds.length === 0) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      // If scrolled near the very bottom, activate the last section (Contact)
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      let currentId = sectionIds[0];
      for (const el of elements) {
        if (el.offsetTop <= scrollPosition) {
          currentId = el.id;
        }
      }
      setActiveId(currentId);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, enabled]);

  return activeId;
}
