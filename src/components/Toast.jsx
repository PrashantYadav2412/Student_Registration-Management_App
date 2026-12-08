import { CheckCircle2, Info, X } from 'lucide-react';

export function Toast({ toast, onDismiss }) {
  return (
    <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">
      {toast && (
        <div className={`toast toast--${toast.tone || 'success'}`}>
          <span className="toast__icon" aria-hidden="true">
            {toast.tone === 'info' ? <Info size={18} /> : <CheckCircle2 size={18} />}
          </span>
          <span className="toast__message">{toast.message}</span>
          <button
            type="button"
            className="toast__close"
            onClick={onDismiss}
            aria-label="Dismiss notification"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
