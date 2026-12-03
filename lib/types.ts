export interface ConfirmDeleteOptions {
  title?: string;
  message?: string;
  onConfirm: () => void | Promise<void>;
}
