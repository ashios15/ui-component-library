import React, { createContext, useContext, useState, useCallback } from "react";
import { cn } from "../../utils/cn";

// ─── Toast Types ───
interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: "default" | "success" | "error" | "warning";
  duration?: number;
}

interface ToastContextValue {
  toast: (item: Omit<ToastItem, "id">) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/**
 * Hook to trigger toast notifications from anywhere in the app.
 *
 * @example
 * ```tsx
 * const { toast } = useToast();
 * toast({ title: 'Saved!', variant: 'success' });
 * ```
 */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
}

const VARIANT_STYLES: Record<ToastItem["variant"], string> = {
  default: "bg-white border-gray-200 text-gray-900",
  success: "bg-green-50 border-green-200 text-green-900",
  error: "bg-red-50 border-red-200 text-red-900",
  warning: "bg-yellow-50 border-yellow-200 text-yellow-900",
};

const VARIANT_ICONS: Record<ToastItem["variant"], string> = {
  default: "ℹ️",
  success: "✅",
  error: "❌",
  warning: "⚠️",
};

/**
 * Toast notification provider. Wrap your app with this to enable toasts.
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const toast = useCallback((item: Omit<ToastItem, "id">) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const newToast: ToastItem = { ...item, id };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, item.duration ?? 4000);
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-80"
        role="region"
        aria-label="Notifications"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "rounded-lg border p-4 shadow-lg animate-in slide-in-from-right-full",
              VARIANT_STYLES[t.variant],
            )}
            role="alert"
            aria-live="polite"
          >
            <div className="flex items-start gap-3">
              <span aria-hidden="true">{VARIANT_ICONS[t.variant]}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold">{t.title}</p>
                {t.description && (
                  <p className="mt-1 text-sm opacity-80">{t.description}</p>
                )}
              </div>
              <button
                onClick={() => dismiss(t.id)}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Dismiss notification"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
