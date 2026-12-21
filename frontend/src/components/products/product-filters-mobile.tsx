'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Button from '../ui/button';
import type { ReactNode } from 'react';
export default function ProductFiltersMobile({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelDivRef = useRef<HTMLDialogElement>(null);
  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);
  useEffect(() => {
    const dialog = panelDivRef.current;
    if (dialog === null) return;
    if (isOpen && dialog.open === false) {
      dialog.showModal();
    } else if (!isOpen && dialog.open === true) {
      dialog.close();
    }
  }, [isOpen]);
  useEffect(() => {
    const desktopMedia = window.matchMedia('(min-width: 48rem)');
    function handleScreenChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsOpen(false);
      }
    }
    desktopMedia.addEventListener('change', handleScreenChange);
    return () => {
      desktopMedia.removeEventListener('change', handleScreenChange);
    };
  }, []);
  return (
    <div className="md:hidden">
      <Button
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="product-filters-panel"
      >
        فیلترها
      </Button>
      <>
        <dialog
          id="product-filters-panel"
          className="fixed inset-x-0 bottom-0 glass rounded-t-3xl p-5 max-h-[80dvh] top-auto m-0 w-full max-w-none backdrop:bg-black/50 overflow-y-auto"
          ref={panelDivRef}
          onCancel={(event) => {
            event.preventDefault();
            handleClose();
          }}
          aria-labelledby="filters-title"
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < rect.left ||
              event.clientX > rect.right ||
              event.clientY < rect.top ||
              event.clientY > rect.bottom
            ) {
              handleClose();
            }
          }}
        >
          <p id="filters-title">پنل فیلترها</p>
          <Button onClick={handleClose}>بستن</Button>
          {children}
        </dialog>
      </>
    </div>
  );
}
