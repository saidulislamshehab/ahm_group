"use client";

import { useEffect } from "react";

interface FindPropertiesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FindPropertiesModal({ isOpen, onClose }: FindPropertiesModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      id="find-properties-modal"
      className={`modal-overlay${isOpen ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <button
          id="modal-close-btn"
          className="modal-close"
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 id="modal-title" className="modal-title">
          Find properties with AI
        </h2>
        <p className="modal-subtitle">
          Chat with our AI for a minute and get your own page of places, with new ones every day.
        </p>
        <form
          id="find-properties-form"
          className="modal-form"
          onSubmit={(e) => {
            e.preventDefault();
            onClose();
          }}
        >
          <input className="modal-input" type="text" name="name" placeholder="Your name" required />
          <input className="modal-input" type="tel" name="phone" placeholder="Mobile phone" required />
          <input className="modal-input" type="email" name="email" placeholder="Email" required />
          <div className="modal-actions">
            <button type="submit" className="button-round color-primary">
              <div className="button-content">
                <div className="button-round-text">
                  <span data-text="Next">Next</span>
                </div>
              </div>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
