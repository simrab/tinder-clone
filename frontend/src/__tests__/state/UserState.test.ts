import { beforeEach, describe, expect, it } from 'vitest';
import { useUsersStore } from '../../state/users.state';
import type { User } from '../../types/user.type';

describe('User Store', () => {
  beforeEach(() => {
    // Reset the store before each test
    useUsersStore.setState({ currentUsers: [] });
  });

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
    expect(state.currentUsers.length).toBe(2);
    expect(state.currentUsers[0].id.value).toBe('123-45-6789');
  });
});
