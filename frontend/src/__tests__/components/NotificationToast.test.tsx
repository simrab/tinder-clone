import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NotificationToast } from '../../components/notifcation/NotificationToast';

vi.mock('@/state/notification.state', () => {
  const mockStore = {
    getState: vi.fn(),
    setState: vi.fn(),
    subscribe: vi.fn(),
    destroy: vi.fn(),
    setNotification: vi.fn(),
  };
  return {
    useNotificationStore: mockStore,
  };
});

vi.mock('@mui/material/Snackbar', () => ({
  default: ({
    children,
    open,
    onClose,
  }: {
    children: React.ReactNode;
    open: boolean;
    onClose: (event: React.SyntheticEvent | Event, reason: string) => void;
  }) => (
    <div data-testid="snackbar" data-open={open}>
      {open && (
        <div>
          {children}
          <button
            data-testid="close-timeout-button"
            onClick={(e) => onClose(e, 'timeout')}
          >
            Auto Close
          </button>
          <button
            data-testid="close-clickaway-button"
            onClick={(e) => onClose(e, 'clickaway')}
          >
            Click Away
          </button>
        </div>
      )}
    </div>
  ),
}));

vi.mock('@mui/material/Alert', () => ({
  default: ({
    children,
    severity,
    action,
  }: {
    children: React.ReactNode;
    severity?: string;
    action?: React.ReactNode;
  }) => (
    <div data-testid="alert" data-severity={severity}>
      <div data-testid="alert-message">{children}</div>
      <div data-testid="alert-action">{action}</div>
    </div>
  ),
}));

vi.mock('@mui/material/IconButton', () => ({
  default: ({
    children,
    onClick,
  }: {
    children: React.ReactNode;
    onClick: (event: React.MouseEvent) => void;
  }) => (
    <button data-testid="icon-button" onClick={onClick}>
      {children}
    </button>
  ),
}));

vi.mock('@mui/icons-material/Close', () => ({
  default: () => <span data-testid="close-icon">X</span>,
}));

vi.mock('zustand', () => ({
  useStore: vi.fn(),
}));

import { useStore } from 'zustand';

const mockUseStore = useStore as unknown as ReturnType<typeof vi.fn>;
const mockSetNotification = vi.fn();

describe('NotificationToast', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('should render notification with correct message and severity', () => {
    mockUseStore.mockImplementation((_store: unknown, selector: unknown) => {
      if (typeof selector === 'function') {
        if (selector.toString().includes('state')) {
          return {
            open: true,
            message: 'Test notification message',
            severity: 'success',
          };
        }
        if (selector.toString().includes('setNotification')) {
          return mockSetNotification;
        }
      }
      return null;
    });

    render(<NotificationToast />);

    const snackbar = screen.getByTestId('snackbar');
    expect(snackbar).toHaveAttribute('data-open', 'true');

    const alertElement = screen.getByTestId('alert');
    expect(alertElement).toHaveAttribute('data-severity', 'success');

    const alertMessage = screen.getByTestId('alert-message');
    expect(alertMessage).toHaveTextContent('Test notification message');
  });

  it('should use fallback message when notification message is null', () => {
    mockUseStore.mockImplementation((_store: unknown, selector: unknown) => {
      if (typeof selector === 'function') {
        if (selector.toString().includes('state')) {
          return {
            open: true,
            message: null,
            severity: 'info',
          };
        }
        if (selector.toString().includes('setNotification')) {
          return mockSetNotification;
        }
      }
      return null;
    });

    render(<NotificationToast message="Fallback message" />);

    const message = screen.getByTestId('alert-message');
    expect(message).toHaveTextContent('Fallback message');
  });

  it('should close notification when close button is clicked', async () => {
    const user = userEvent.setup();

    mockUseStore.mockImplementation((_store: unknown, selector: unknown) => {
      if (typeof selector === 'function') {
        try {
          const result = selector({ setNotification: mockSetNotification });
          if (result === mockSetNotification) {
            return mockSetNotification;
          }
        } catch (e) {
          console.error(e);
        }
        if (selector.toString().includes('state')) {
          return {
            open: true,
            message: 'Test message',
            severity: 'info',
          };
        }
        if (selector.toString().includes('setNotification')) {
          return mockSetNotification;
        }
      }
      return null;
    });

    render(<NotificationToast />);

    const closeButton = screen.getByTestId('icon-button');
    await user.click(closeButton);
    expect(mockSetNotification).toHaveBeenCalledWith(false, null, 'info');
  });

  it('should not close notification on clickaway', async () => {
    const user = userEvent.setup();
    mockSetNotification.mockClear();

    mockUseStore.mockImplementation((_store: unknown, selector: unknown) => {
      if (typeof selector === 'function') {
        if (selector.toString().includes('state')) {
          return {
            open: true,
            message: 'Test message',
            severity: 'info',
          };
        }
        if (selector.toString().includes('setNotification')) {
          return mockSetNotification;
        }
      }
      return null;
    });

    render(<NotificationToast />);
    const clickAwayButton = screen.getByTestId('close-clickaway-button');
    await user.click(clickAwayButton);
    expect(mockSetNotification).not.toHaveBeenCalled();
  });

  it('should close notification on timeout', async () => {
    const user = userEvent.setup();

    // Reset mockSetNotification for this test
    mockSetNotification.mockClear();

    // Reset mock store implementation for this test
    mockUseStore.mockImplementation((_store: unknown, selector: unknown) => {
      if (typeof selector === 'function') {
        // Match the actual selector function used in the component
        try {
          const result = selector({ setNotification: mockSetNotification });
          if (result === mockSetNotification) {
            return mockSetNotification;
          }
        } catch (e) {
          console.error(e);
        }
        if (selector.toString().includes('state')) {
          return {
            open: true,
            message: 'Test message',
            severity: 'info',
          };
        }
      }
      return null;
    });

    render(<NotificationToast />);

    const timeoutButton = screen.getByTestId('close-timeout-button');

    await user.click(timeoutButton);

    expect(mockSetNotification).toHaveBeenCalledWith(false, null, 'info');
  });
});
