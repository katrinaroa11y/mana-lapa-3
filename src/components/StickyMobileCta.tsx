import React, { useEffect, useState } from 'react';
import Calendar from 'lucide-react/dist/esm/icons/calendar';

interface StickyMobileCtaProps {
  onOpenBooking: () => void;
}

export const StickyMobileCta: React.FC<StickyMobileCtaProps> = ({ onOpenBooking }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 768px)');
    let observer: IntersectionObserver | null = null;

    const cleanupObserver = () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    };

    const setupObserver = () => {
      cleanupObserver();

      if (!mobileQuery.matches) {
        setIsVisible(false);
        return;
      }

      const triggerBtn = document.getElementById('hero-more-about-btn');
      if (!triggerBtn || typeof IntersectionObserver === 'undefined') {
        setIsVisible(false);
        return;
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          const scrolledPastTriggerBtn =
            !entry.isIntersecting && entry.boundingClientRect.bottom <= 65;
          setIsVisible(scrolledPastTriggerBtn);
        },
        {
          root: null,
          rootMargin: '-64px 0px 0px 0px',
          threshold: 0,
        }
      );

      observer.observe(triggerBtn);
    };

    setupObserver();
    mobileQuery.addEventListener('change', setupObserver);

    return () => {
      mobileQuery.removeEventListener('change', setupObserver);
      cleanupObserver();
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-[calc(16px+env(safe-area-inset-bottom))] z-30 flex justify-center pointer-events-none min-[769px]:hidden transition-all duration-200 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      }`}
      aria-hidden={!isVisible}
    >
      <button
        type="button"
        onClick={onOpenBooking}
        tabIndex={isVisible ? 0 : -1}
        className={`inline-flex items-center justify-center space-x-2 h-[46px] px-6 rounded-md bg-[#e08e69] hover:bg-[#cb7c57] text-[#FAF8F5] border border-[#e08e69] hover:border-[#cb7c57] font-medium text-sm tracking-wide shadow-[0_6px_18px_-4px_rgba(28,39,51,0.24)] transition-colors whitespace-nowrap cursor-pointer ${
          isVisible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <Calendar className="w-4 h-4 shrink-0" />
        <span>Pieteikt pirmo tikšanos</span>
      </button>
    </div>
  );
};
