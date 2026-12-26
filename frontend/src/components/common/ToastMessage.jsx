import { useEffect } from 'react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';

export default function ToastMessage({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => onDismiss(), 3500);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const Icon =
    toast.type === 'error'
      ? AlertTriangle
      : toast.type === 'info'
        ? Info
        : CheckCircle2;

  return (
    <div className="toast-container" role="status" aria-live="polite">
      <div className={`toast-item ${toast.type || 'success'}`}>
        <Icon size={18} aria-hidden="true" />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}

