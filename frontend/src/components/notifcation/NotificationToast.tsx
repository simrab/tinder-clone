import { useNotificationStore } from '@/state/notification.state';
import CloseIcon from '@mui/icons-material/Close';
import Alert from '@mui/material/Alert';
import IconButton from '@mui/material/IconButton';
import Snackbar, { type SnackbarCloseReason } from '@mui/material/Snackbar';
import { useStore } from 'zustand';

type ErrorNotificationToastProps = {
  message?: string;
};

export function NotificationToast({ message }: ErrorNotificationToastProps) {
  const notification = useStore(useNotificationStore, (state) => state);
  const setNotification = useStore(
    useNotificationStore,
    (state) => state.setNotification
  );
  const action = (
    <>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </>
  );
  function handleClose(
    _event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason
  ) {
    if (reason === 'clickaway') {
      return;
    }

    setNotification(false, null, 'info');
  }
  return (
    <Snackbar
      open={notification.open}
      autoHideDuration={6000}
      onClose={handleClose}
    >
      <Alert
        action={action}
        severity={notification.severity || 'info'}
        sx={{ width: '100%' }}
      >
        {notification.message || message}
      </Alert>
    </Snackbar>
  );
}
