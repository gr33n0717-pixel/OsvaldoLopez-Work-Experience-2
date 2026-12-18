import React, { useEffect, useRef } from 'react'

export default function Dialog({ title, onClose, children, footer }) {
  const panelRef = useRef(null)
  const firstRef = useRef(null);
  const lastRef = useRef(null);
  const triggerRef = useRef(null);


  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") {onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const nextElement = event.shiftKey ? lastRef.current : firstRef.current;
      const shouldWrap = event.shiftKey
        ? document.activeElement === firstRef.current
        : document.activeElement === lastRef.current;

      if (shouldWrap) {
        event.preventDefault();
        nextElement.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);


  useEffect(() => {
    triggerRef.current = document.activeElement;
    if (!panelRef.current) return;
    const focusedElements = panelRef.current.querySelectorAll(
      "input, select, button",
    );
    const first = focusedElements[0];
    const last = focusedElements[focusedElements.length - 1];
    firstRef.current = first;
    lastRef.current = last;
    if (first) first.focus();
    return () => {
      triggerRef.current.focus();
    };
  }, []);


  return (
    <div className="dialog-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-label={title} ref={panelRef}>
        <div className="dialog__head">
          <h3 className="dialog__title">{title}</h3>
          <button type="button" className="dialog__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="dialog__body">{children}</div>
        {footer && <div className="dialog__foot">{footer}</div>}
      </div>
    </div>
  )
}
