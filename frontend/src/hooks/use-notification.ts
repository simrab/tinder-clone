import { useNotificationStore } from '@/state/notification.state';
import { useStore } from 'zustand';

const useNotification = () => {
  const setNotification = useStore(
    useNotificationStore,
    (state) => state.setNotification
  );
  const notifyError = (message: string) => {
    setNotification(true, message, 'error');
  };
  const notifySuccess = (message: string) => {
    setNotification(true, message, 'success');
  };
  return {
    notifyError,
    notifySuccess,
  };
};

export default useNotification;
