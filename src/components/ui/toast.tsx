"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { X, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastType = "success" | "error" | "info";

export type Toast = {
  id: string;
  title: string;
  description?: string;
  type?: ToastType;
  duration?: number;
};

type ToastContextType = {
  toast: (options: Omit<Toast, "id">) => void;
  toasts: Toast[];
  dismiss: (id: string) => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = React.useCallback(({ title, description, type = "info", duration = 4000 }: Omit<Toast, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, description, type, duration }]);
  }, []);

  const dismiss = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast, toasts, dismiss }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-md w-full p-4 pointer-events-none">
        {toasts.map((t) => (
          <ToastCard key={t.id} toast={t} onClose={() => dismiss(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// ToastCard component
function ToastCard({ toast, onClose }: { toast: Toast; onClose: () => void }) {
  useEffect(() => {
    if (toast.duration === Infinity) return;
    const timer = setTimeout(onClose, toast.duration || 4000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  return (
    <div
      className={cn(
        "pointer-events-auto flex w-full items-start gap-3 rounded-xl border bg-white p-4 shadow-xl transition-all duration-300 animate-in slide-in-from-bottom-5",
        toast.type === "success" && "border-emerald-100 bg-emerald-50/95 text-emerald-900 shadow-emerald-500/5",
        toast.type === "error" && "border-red-100 bg-red-50/95 text-red-900 shadow-red-500/5",
        toast.type === "info" && "border-slate-100 bg-white/95 text-slate-800 shadow-slate-500/5"
      )}
    >
      <div className="shrink-0 mt-0.5">
        {toast.type === "success" && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
        {toast.type === "error" && <AlertCircle className="h-5 w-5 text-red-600" />}
        {toast.type === "info" && <Info className="h-5 w-5 text-purple-600" />}
      </div>
      <div className="flex-1 grid gap-1">
        <h4 className="text-sm font-semibold leading-none">{toast.title}</h4>
        {toast.description && <p className="text-xs opacity-80 leading-normal">{toast.description}</p>}
      </div>
      <button onClick={onClose} className="shrink-0 text-slate-400 hover:text-slate-600 transition-colors">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
