'use client';

import React, { useEffect, useRef, MouseEvent, TouchEvent, ReactNode } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import '@/styles/UI/modal-component.css';

export interface ModalConfig {
  /** Modal width variant */
  maxWidth?: 'sm' | 'md' | 'lg' | string;
  /** Styling variant for themed modals */
  variant?: 'default' | 'project' | 'poem';
  /** Whether to show the header section */
  showHeader?: boolean;
  /** Whether to show navigation arrows on sides (desktop) */
  showSideNav?: boolean;
  /** Whether to show pulsing glow effect on nav buttons */
  showNavPulse?: boolean;
  /** Whether to show footer navigation */
  showFooter?: boolean;
  /** Custom class for the backdrop */
  backdropClassName?: string;
  /** Custom class for the modal container */
  modalClassName?: string;
  /** Custom class for the modal body/content */
  bodyClassName?: string;
  /** Whether side nav uses decorative styling (poem style) */
  decorativeNav?: boolean;
}

interface ModalComponentProps {
  isOpen: boolean;
  onClose: () => void;
  onPrev: (() => void) | null;
  onNext: (() => void) | null;
  currentIndex: number;
  totalCount: number;
  config?: ModalConfig;
  /** Custom header content - if provided, showHeader should be true */
  headerContent?: ReactNode;
  /** Main modal body content */
  children: ReactNode;
  /** Custom footer center content (between nav buttons) */
  footerCenterContent?: ReactNode;
  /** Additional footer content (e.g., mobile close button) */
  footerExtraContent?: ReactNode;
  /** Custom content to replace the next button (e.g., CTA link on last slide) */
  nextButtonOverride?: ReactNode;
  /** Callback when swipe direction changes (for animations) */
  onSwipeDirectionChange?: (direction: 'left' | 'right' | null) => void;
  /** Additional class for content wrapper (for animation states) */
  contentClassName?: string;
  /** Accessible name announced by screen readers when the dialog opens */
  ariaLabel?: string;
}

const defaultConfig: ModalConfig = {
  maxWidth: 'md',
  variant: 'default',
  showHeader: true,
  showSideNav: true,
  showNavPulse: false,
  showFooter: true,
  decorativeNav: false,
};

const getMaxWidthStyle = (maxWidth: string | undefined): string => {
  switch (maxWidth) {
    case 'sm':
      return '520px';
    case 'md':
      return '700px';
    case 'lg':
      return '900px';
    default:
      return maxWidth || '700px';
  }
};

const ModalComponent: React.FC<ModalComponentProps> = ({
  isOpen,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
  config = {},
  headerContent,
  children,
  footerCenterContent,
  footerExtraContent,
  nextButtonOverride,
  onSwipeDirectionChange,
  contentClassName,
  ariaLabel,
}) => {
  const mergedConfig = { ...defaultConfig, ...config };
  const {
    maxWidth,
    variant,
    showHeader,
    showSideNav,
    showNavPulse,
    showFooter,
    backdropClassName,
    modalClassName,
    bodyClassName,
    decorativeNav,
  } = mergedConfig;

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const modalBodyRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Move focus into the dialog on open and hand it back to whatever opened it
  // on close, so keyboard users don't lose their place on the page.
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    return () => previouslyFocused?.focus?.();
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Arrow keys belong to form controls (caret movement, option choice)
      // and to native scrolling when nothing in the modal is handling them.
      const target = e.target as HTMLElement | null;
      const inFormControl =
        !!target &&
        (target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
      // Keep Tab cycling within the modal (side nav buttons sit on the backdrop)
      if (e.key === 'Tab' && backdropRef.current) {
        const focusable = Array.from(
          backdropRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        const inside = backdropRef.current.contains(active);
        if (e.shiftKey && (active === first || !inside || active === dialogRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !inside)) {
          e.preventDefault();
          first.focus();
        }
      }
      if (inFormControl || e.defaultPrevented) return;
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
      // Up/Down are not used for navigation; the browser scrolls the focused
      // modal body natively, so they are left alone.
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, onPrev, onNext]);

  // Scroll to top when content changes
  useEffect(() => {
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }
  }, [currentIndex]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const deltaX = touchEndX - touchStartX.current;
    const deltaY = touchEndY - touchStartY.current;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      if (deltaX > 0 && onPrev) {
        onSwipeDirectionChange?.('right');
        onPrev();
      } else if (deltaX < 0 && onNext) {
        onSwipeDirectionChange?.('left');
        onNext();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  const backdropClass = `modal-component-backdrop modal-component-backdrop--${variant} ${backdropClassName || ''}`.trim();
  const containerClass = `modal-component modal-component--${variant} ${modalClassName || ''}`.trim();
  const bodyClass = `modal-component-body modal-component-body--${variant} ${bodyClassName || ''}`.trim();

  // Two navigation pairs (side and footer) exist, so their names must differ
  const noun = variant === 'project' ? 'project' : variant === 'poem' ? 'poem' : 'item';

  const renderNavIcon = (direction: 'prev' | 'next') => {
    if (decorativeNav) {
      return (
        <>
          <span className="nav-icon">{direction === 'prev' ? '‹' : '›'}</span>
          {showNavPulse && <span className="nav-pulse"></span>}
        </>
      );
    }
    return direction === 'prev' ? <ChevronLeft size={24} /> : <ChevronRight size={24} />;
  };

  return (
    <div className={backdropClass} onClick={handleBackdropClick} ref={backdropRef}>
      {/* Side navigation - Previous */}
      {showSideNav && onPrev && (
        <button
          className={`modal-component-nav modal-component-nav--prev modal-component-nav--${variant} ${decorativeNav ? 'modal-component-nav--decorative' : ''}`}
          onClick={onPrev}
          aria-label={`Previous ${noun}`}
        >
          {renderNavIcon('prev')}
        </button>
      )}

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        tabIndex={-1}
        className={containerClass}
        style={{ maxWidth: getMaxWidthStyle(maxWidth) }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Header */}
        {showHeader && headerContent && (
          <div className={`modal-component-header modal-component-header--${variant}`}>
            {headerContent}
            <button
              className="modal-component-close"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>
        )}

        {/* Close button for modals without header */}
        {!showHeader && (
          <button
            className={`modal-component-close modal-component-close--floating modal-component-close--${variant}`}
            onClick={onClose}
            aria-label="Close"
          >
            <span>&times;</span>
          </button>
        )}

        {/* Body */}
        <div
          className={`${bodyClass} ${contentClassName || ''}`}
          ref={modalBodyRef}
        >
          {children}

          {/* Footer */}
          {showFooter && (
            <div className={`modal-component-footer modal-component-footer--${variant}`}>
              <button
                className="modal-component-footer-nav"
                onClick={onPrev || undefined}
                disabled={!onPrev}
                aria-label={`Previous ${noun} (footer)`}
              >
                {decorativeNav ? '‹' : <ChevronLeft size={20} />}
              </button>

              <div className="modal-component-footer-center">
                {footerCenterContent || (
                  <span className="modal-component-counter">
                    {currentIndex + 1} / {totalCount}
                  </span>
                )}
              </div>

              {nextButtonOverride || (
                <button
                  className="modal-component-footer-nav"
                  onClick={onNext || undefined}
                  disabled={!onNext}
                  aria-label={`Next ${noun} (footer)`}
                >
                  {decorativeNav ? '›' : <ChevronRight size={20} />}
                </button>
              )}

              {footerExtraContent}
            </div>
          )}
        </div>
      </div>

      {/* Side navigation - Next (or nextButtonOverride on last item) */}
      {showSideNav && (onNext || nextButtonOverride) && (
        onNext ? (
          <button
            className={`modal-component-nav modal-component-nav--next modal-component-nav--${variant} ${decorativeNav ? 'modal-component-nav--decorative' : ''}`}
            onClick={onNext}
            aria-label={`Next ${noun}`}
          >
            {renderNavIcon('next')}
          </button>
        ) : (
          <div className="modal-component-nav modal-component-nav--next modal-component-nav--override">
            {nextButtonOverride}
          </div>
        )
      )}

    </div>
  );
};

export default ModalComponent;
