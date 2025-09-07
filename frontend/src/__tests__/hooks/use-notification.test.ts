import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useStore } from 'zustand';
import useNotification from '../../hooks/use-notification';
vi.mock('@/state/notification.state', () => ({
  useNotificationStore: {
    getState: () => ({
      open: false,
      message: null,
      severity: 'info',
      setNotification: vi.fn(),
    }),
  },
}));

vi.mock('zustand', () => ({
  useStore: vi.fn(),
}));

describe('useNotification', () => {
  const mockSetNotification = vi.fn();

  beforeEach(() => {
    mockSetNotification.mockClear();
    vi.mocked(useStore).mockImplementation(() => mockSetNotification);
  });

  it('should call setNotification with error params', () => {
    const { result } = renderHook(() => useNotification());
    const errorMessage = 'Test error message';

    result.current.notifyError(errorMessage);

    expect(mockSetNotification).toHaveBeenCalledWith(
      true,
      errorMessage,
      'error'
    );
  });

  it('should call setNotification with success params', () => {
    const { result } = renderHook(() => useNotification());
    const successMessage = 'Test success message';

    result.current.notifySuccess(successMessage);

    expect(mockSetNotification).toHaveBeenCalledWith(
      true,
      successMessage,
      'success'
    );
  });
});
