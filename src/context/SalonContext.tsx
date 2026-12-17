import React, { createContext, useContext, useState, useEffect } from 'react';

type CookieStatus = 'pending' | 'accepted' | 'declined';

interface SalonContextValue {
  favoriteServiceIds: string[];
  favoriteGalleryIds: string[];
  toggleFavoriteService: (id: string) => void;
  toggleFavoriteGallery: (id: string) => void;
  cookieStatus: CookieStatus;
  setCookieStatus: (status: CookieStatus) => void;
  discountModalOpen: boolean;
  openDiscountModal: () => void;
  closeDiscountModal: () => void;
  discountClaimed: boolean;
  markDiscountClaimed: () => void;
}

const SalonContext = createContext<SalonContextValue | null>(null);

export function SalonProvider({ children }: { children: React.ReactNode }) {
  const [favoriteServiceIds, setFavoriteServiceIds] = useState<string[]>([
    'hair-balayage',
    'skin-custom-glow',
  ]);
  const [favoriteGalleryIds, setFavoriteGalleryIds] = useState<string[]>(['gal-1', 'gal-2']);
  const [cookieStatus, setCookieStatus] = useState<CookieStatus>('pending');

  // Session-only React state for the 15% off first-visit modal
  const [discountModalOpen, setDiscountModalOpen] = useState(false);
  const [discountHasTriggered, setDiscountHasTriggered] = useState(false);
  const [discountClaimed, setDiscountClaimed] = useState(false);

  const toggleFavoriteService = (id: string) => {
    setFavoriteServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleFavoriteGallery = (id: string) => {
    setFavoriteGalleryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openDiscountModal = () => {
    setDiscountHasTriggered(true);
    setDiscountModalOpen(true);
  };

  const closeDiscountModal = () => {
    setDiscountModalOpen(false);
  };

  const markDiscountClaimed = () => {
    setDiscountClaimed(true);
  };

  // Trigger once per session after ~20 seconds OR ~40% scroll
  useEffect(() => {
    if (discountHasTriggered) return;

    const timer = window.setTimeout(() => {
      setDiscountHasTriggered(true);
      setDiscountModalOpen(true);
    }, 20000);

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const scrollRatio = window.scrollY / docHeight;
      if (scrollRatio >= 0.4) {
        setDiscountHasTriggered(true);
        setDiscountModalOpen(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [discountHasTriggered]);

  return (
    <SalonContext.Provider
      value={{
        favoriteServiceIds,
        favoriteGalleryIds,
        toggleFavoriteService,
        toggleFavoriteGallery,
        cookieStatus,
        setCookieStatus,
        discountModalOpen,
        openDiscountModal,
        closeDiscountModal,
        discountClaimed,
        markDiscountClaimed,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
}

export function useSalon(): SalonContextValue {
  const ctx = useContext(SalonContext);
  if (!ctx) {
    throw new Error('useSalon must be used within a SalonProvider');
  }
  return ctx;
}
