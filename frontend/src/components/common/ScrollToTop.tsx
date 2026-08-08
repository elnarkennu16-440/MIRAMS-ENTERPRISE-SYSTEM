import { useEffect } from 'react';

interface ScrollToTopProps {
  currentView: string;
}

export default function ScrollToTop({ currentView }: ScrollToTopProps) {
  useEffect(() => {
    // Force immediate and smooth scroll reset to origin (top) on view switch
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [currentView]);

  return null;
}