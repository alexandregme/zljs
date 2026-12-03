export type ToastType = "success" | "error" | "info" | "warning";

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
  /** A line under the message, such as the reason of an error. `Copy` copies it too. */
  description?: string;
}

export interface ToastState {
  toasts: Toast[];
  addToast: (message: string, type?: ToastType, description?: string) => number;
  removeToast: (id: number) => void;
  success: (message: string, description?: string) => number;
  error: (message: string, description?: string) => number;
  info: (message: string, description?: string) => number;
  warning: (message: string, description?: string) => number;
}
