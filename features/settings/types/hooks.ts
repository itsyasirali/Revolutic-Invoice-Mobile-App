export interface NotificationPrefs {
  /** Master switch: off hides the badge and the notification list. */
  enabled: boolean;
  invoices: boolean;
  payments: boolean;
}

export interface UpdateProfileInput {
  name?: string;
  email?: string;
}

export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
}
