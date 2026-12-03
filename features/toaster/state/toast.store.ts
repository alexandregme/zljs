import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { toastDevtools, toastInitialState } from "./toast.const";
import type { ToastState } from "./toast.interface";

let toastId = 0;

export const useToastStore = create<ToastState>()(
  devtools(
    (set, get) => ({
      ...toastInitialState,
      addToast: (message, type = "error", description) => {
        const id = ++toastId;
        const toast = {
          id,
          message,
          type,
          ...(description && { description }),
        };
        set((s) => ({ toasts: [...s.toasts, toast] }), false, "addToast");
        return id;
      },
      removeToast: (id) =>
        set(
          (s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }),
          false,
          "removeToast",
        ),
      success: (message, description) =>
        get().addToast(message, "success", description),
      error: (message, description) =>
        get().addToast(message, "error", description),
      info: (message, description) =>
        get().addToast(message, "info", description),
      warning: (message, description) =>
        get().addToast(message, "warning", description),
    }),
    toastDevtools,
  ),
);
