"use client";

import * as React from "react";
import { create } from "zustand";

export type Toast = {
  id: string;
  title?: string;
  description?: React.ReactNode;
  duration?: number;
};

interface ToastStore {
  toasts: Toast[];
  add: (toast: Omit<Toast, "id">) => void;
  remove: (id: string) => void;
}

const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  add: (toast) =>
    set((state) => ({
      toasts: [...state.toasts, { id: crypto.randomUUID(), duration: 5000, ...toast }],
    })),
  remove: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

export function useToast() {
  return useToastStore((state) => ({
    toasts: state.toasts,
    toast: state.add,
    dismiss: state.remove,
  }));
}

export function useToastQueue() {
  return useToastStore();
}
