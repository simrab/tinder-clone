import { defaults } from '@/utils/api';
import type { AlertColor } from '@mui/material/Alert';
import { create } from 'zustand';

export type NotificationState = {
  open: boolean;
  message: string | null;
  severity: AlertColor;
  setNotification: (
    open: boolean,
    message: string | null,
    severity: AlertColor
  ) => void;
};
export const useNotificationStore = create<NotificationState>((set) => ({
  message: defaults.error.message,
  open: false,
  severity: 'info',
  setNotification: (open, message, severity) =>
    set({ open, message, severity }),
}));
