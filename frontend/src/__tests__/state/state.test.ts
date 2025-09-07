import { describe, expect, it } from 'vitest';
import { useErrorStore } from '../../state/error.state';
import { useNotificationStore } from '../../state/notification.state';
import { useUsersStore } from '../../state/users.state';
import type { User } from '../../types/user.type';

describe('State Management', () => {
  describe('userStore', () => {
    it('should initialize with empty users array', () => {
      const state = useUsersStore.getState();
      expect(state.currentUsers).toEqual([]);
    });

    it('should update users when updateCurrentUsers is called', () => {
      const mockUsers: User[] = [
        { id: { name: 'SSN', value: '123-45-6789' } } as User,
        { id: { name: 'SSN', value: '987-65-4321' } } as User,
      ];

      useUsersStore.getState().updateCurrentUsers(mockUsers);

      const state = useUsersStore.getState();
      expect(state.currentUsers).toEqual(mockUsers);
      expect(state.currentUsers).toHaveLength(2);
    });
  });

  describe('errorStore', () => {
    it('should initialize with null error', () => {
      const state = useErrorStore.getState();
      expect(state.error).toBeNull();
    });

    it('should update error when setError is called', () => {
      const errorMessage = 'Test error message';

      useErrorStore.getState().setError(errorMessage);

      const state = useErrorStore.getState();
      expect(state.error).toBe(errorMessage);
    });

    it('should clear error when setError is called with null', () => {
      // First set an error
      useErrorStore.getState().setError('Test error');

      // Then clear it
      useErrorStore.getState().setError(null);

      const state = useErrorStore.getState();
      expect(state.error).toBeNull();
    });
  });

  describe('notificationStore', () => {
    it('should initialize with default values', () => {
      const state = useNotificationStore.getState();
      expect(state.open).toBe(false);
      expect(state.severity).toBe('info');
      expect(typeof state.message).toBe('string');
    });

    it('should update notification state when setNotification is called', () => {
      const message = 'Test notification';

      useNotificationStore.getState().setNotification(true, message, 'success');

      const state = useNotificationStore.getState();
      expect(state.open).toBe(true);
      expect(state.message).toBe(message);
      expect(state.severity).toBe('success');
    });
  });
});
