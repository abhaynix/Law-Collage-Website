"use client";

import { useCallback, useEffect, useRef } from "react";

const EXIT_MS = 160;

/**
 * Modal, lightbox and drawer on top of the native <dialog>, which gives focus
 * trapping, Escape handling and an inert background for free.
 */
export default function Dialog({ open, onClose, label, className = "", drawer = false, children }) {
  const ref = useRef(null);
  const timer = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    clearTimeout(timer.current);
    if (open) {
      delete node.dataset.closing;
      if (!node.open) node.showModal();
    } else if (node.open) {
      node.dataset.closing = "";
      timer.current = setTimeout(() => {
        delete node.dataset.closing;
        node.close();
      }, EXIT_MS);
    }
    return () => clearTimeout(timer.current);
  }, [open]);

  const handleCancel = useCallback(
    (event) => {
      event.preventDefault();
      onClose();
    },
    [onClose],
  );

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={handleCancel}
      onClick={(event) => event.target === ref.current && onClose()}
      className={`ui-dialog ${drawer ? "ui-drawer" : ""} ${className}`}
    >
      {children}
    </dialog>
  );
}
