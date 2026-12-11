import React from "react";
import Icon from "./Icon";

/* Toast notification — slides in from the bottom, auto-dismisses via store. */
export default function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="toast" role="status">
      <span className="toast-check"><Icon name="check" size={13} /></span>
      <span className="toast-text">{message}</span>
      <button onClick={onClose} aria-label="Dismiss notification">
        <Icon name="close" size={16} />
      </button>
    </div>
  );
}
