import { useEffect, useState, type ReactNode } from "react";

export type ToastVariant = "default" | "destructive";

export interface ToastItem {
  id: string;
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  variant?: ToastVariant;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

type ToastInput = Omit<ToastItem, "id">;

const MAX_TOASTS = 3;
const AUTO_REMOVE_MS = 4000;

type Listener = (items: ToastItem[]) => void;

let currentToasts: ToastItem[] = [];
const listeners = new Set<Listener>();
const removalTimers = new Map<string, ReturnType<typeof setTimeout>>();
let idCounter = 0;

function publish() {
  for (const listener of listeners) {
    listener(currentToasts);
  }
}

function scheduleRemoval(id: string) {
  if (removalTimers.has(id)) {
    return;
  }
  const timer = setTimeout(() => {
    removalTimers.delete(id);
    currentToasts = currentToasts.filter((item) => item.id !== id);
    publish();
  }, AUTO_REMOVE_MS);
  removalTimers.set(id, timer);
}

/** Dismisses one toast by id, or all active toasts when omitted. */
export function dismissToast(id?: string) {
  currentToasts = currentToasts.map((item) => {
    if (id !== undefined && item.id !== id) {
      return item;
    }
    scheduleRemoval(item.id);
    return { ...item, open: false };
  });
  publish();
}

/** Enqueues a toast notification and returns controls for it. */
export function toast(input: ToastInput) {
  idCounter = (idCounter + 1) % Number.MAX_SAFE_INTEGER;
  const id = String(idCounter);

  const dismiss = () => dismissToast(id);
  const update = (patch: Partial<ToastItem>) => {
    currentToasts = currentToasts.map((item) =>
      item.id === id ? { ...item, ...patch } : item
    );
    publish();
  };

  const entry: ToastItem = {
    ...input,
    id,
    open: true,
    onOpenChange: (open) => {
      if (!open) {
        dismiss();
      }
      input.onOpenChange?.(open);
    },
  };

  currentToasts = [entry, ...currentToasts].slice(0, MAX_TOASTS);
  publish();

  return { id, dismiss, update };
}

/** Subscribes a component to the global toast queue. */
export function useToast() {
  const [toasts, setToasts] = useState<ToastItem[]>(currentToasts);

  useEffect(() => {
    listeners.add(setToasts);
    return () => {
      listeners.delete(setToasts);
    };
  }, []);

  return {
    toasts,
    toast,
    dismiss: dismissToast,
  };
}

