'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import Loading from '@/app/loading';

interface BackgroundContextType {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const BackgroundContext = createContext<BackgroundContextType | undefined>(
  undefined
);

export const useBackground = () => {
  const context = useContext(BackgroundContext);

  if (!context) {
    throw new Error('useBackground must be used within a BackgroundProvider');
  }
  return context;
};

export const BackgroundProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [showLoader, setShowLoader] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [contentLoaded, setContentLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = '/login-banner.jpeg';

    const handleLoad = () => {
      setImageLoaded(true);
    };

    const checkContentLoaded = () => {
      if (document.readyState === 'complete') {
        setContentLoaded(true);
      }
    };

    document.addEventListener('readystatechange', checkContentLoaded);

    checkContentLoaded();

    img.addEventListener('load', handleLoad);

    return () => {
      img.removeEventListener('load', handleLoad);
      document.removeEventListener('readystatechange', checkContentLoaded);
      document.body.dataset.loaded = 'false';
    };
  }, []);

  useEffect(() => {
    if (imageLoaded && contentLoaded) {
      setTimeout(() => {
        document.body.dataset.loaded = 'true';
        setIsLoading(false);
        setTimeout(() => {
          setShowLoader(false);
        }, 700);
      }, 700);
    }
  }, [imageLoaded, contentLoaded]);

  return (
    <BackgroundContext.Provider value={{ isLoading, setIsLoading }}>
      {showLoader && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 9999,
            backgroundColor: 'white',
            opacity: isLoading ? 1 : 0,
            transition: 'opacity 0.5s ease-in-out',
            pointerEvents: isLoading ? 'auto' : 'none'
          }}
        >
          <Loading />
        </div>
      )}
      <div
        style={{
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.5s ease-in-out'
        }}
      >
        {children}
      </div>
    </BackgroundContext.Provider>
  );
};
