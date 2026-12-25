import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR =
    'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Shared accessible modal behavior:
 * - Locks body scroll while open and restores the previous overflow value.
 * - Closes on Escape and traps Tab focus within modalRef.
 * - Moves focus into the modal on open and restores focus to triggerRef on close.
 */
const useModalBehavior = ({ isOpen, onClose, modalRef, initialFocusRef, triggerRef, bodyClass }) => {
    const wasOpenRef = useRef(false);

    useEffect(() => {
        if (!isOpen) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        if (bodyClass) document.body.classList.add(bodyClass);
        return () => {
            document.body.style.overflow = prevOverflow;
            if (bodyClass) document.body.classList.remove(bodyClass);
        };
    }, [isOpen, bodyClass]);

    useEffect(() => {
        if (isOpen) {
            wasOpenRef.current = true;
            const t = setTimeout(() => {
                const target = initialFocusRef?.current || modalRef?.current;
                target?.focus();
            }, 60);
            return () => clearTimeout(t);
        } else if (wasOpenRef.current) {
            wasOpenRef.current = false;
            triggerRef?.current?.focus();
        }
    }, [isOpen, initialFocusRef, modalRef, triggerRef]);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
                return;
            }
            if (e.key === 'Tab') {
                const el = modalRef.current;
                if (!el) return;
                const focusable = [...el.querySelectorAll(FOCUSABLE_SELECTOR)];
                if (!focusable.length) return;
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (e.shiftKey) {
                    if (document.activeElement === first || !el.contains(document.activeElement)) {
                        e.preventDefault();
                        last.focus();
                    }
                } else if (document.activeElement === last || !el.contains(document.activeElement)) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose, modalRef]);
};

export default useModalBehavior;
