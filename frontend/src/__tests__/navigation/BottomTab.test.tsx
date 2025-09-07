import { render, screen } from '@testing-library/react';
import * as routerDom from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import BottomTab from '../../navigation/BottomTab';

vi.mock('react-router-dom', () => ({
  useLocation: () => ({ pathname: '/' }),
}));

vi.mock('@mui/material/BottomNavigation', () => ({
  default: vi.fn(({ children, onChange }) => (
    <div data-testid="bottom-navigation" onChange={onChange}>
      {children}
    </div>
  )),
}));

vi.mock('@mui/material/BottomNavigationAction', () => ({
  default: vi.fn(
    ({
      label,
      value,
      disabled,
      'aria-disabled': ariaDisabled,
      icon,
      onChange,
    }) => (
      <button
        data-testid={`bottom-nav-action-${label.toLowerCase()}`}
        data-value={value}
        disabled={disabled}
        aria-disabled={ariaDisabled}
        onClick={() => onChange && onChange(null, value)}
      >
        {icon}
        {label}
      </button>
    )
  ),
}));

vi.mock('@mui/icons-material/Favorite', () => ({
  default: () => <span data-testid="favorite-icon">❤️</span>,
}));

vi.mock('@mui/icons-material/Swipe', () => ({
  default: () => <span data-testid="swipe-icon">👆</span>,
}));

describe('BottomTab', () => {
  it('should render navigation actions', () => {
    const navigateTo = vi.fn();
    render(<BottomTab navigateTo={navigateTo} />);

    expect(screen.getByTestId('bottom-nav-action-swipe')).toBeInTheDocument();
    expect(screen.getByTestId('bottom-nav-action-matches')).toBeInTheDocument();

    expect(screen.getByTestId('swipe-icon')).toBeInTheDocument();
    expect(screen.getByTestId('favorite-icon')).toBeInTheDocument();
  });

  it('should disable the current route button', () => {
    const navigateTo = vi.fn();

    vi.spyOn(routerDom, 'useLocation').mockReturnValue({
      pathname: '/',
      state: null,
      key: '',
      search: '',
      hash: '',
    });

    const { rerender } = render(<BottomTab navigateTo={navigateTo} />);

    expect(screen.getByTestId('bottom-nav-action-swipe')).toHaveAttribute(
      'disabled'
    );
    expect(screen.getByTestId('bottom-nav-action-swipe')).toHaveAttribute(
      'aria-disabled',
      'true'
    );

    expect(screen.getByTestId('bottom-nav-action-matches')).not.toHaveAttribute(
      'disabled'
    );
    expect(screen.getByTestId('bottom-nav-action-matches')).toHaveAttribute(
      'aria-disabled',
      'false'
    );

    vi.spyOn(routerDom, 'useLocation').mockReturnValue({
      pathname: '/matches',
      state: null,
      key: '',
      search: '',
      hash: '',
    });

    rerender(<BottomTab navigateTo={navigateTo} />);

    expect(screen.getByTestId('bottom-nav-action-matches')).toHaveAttribute(
      'disabled'
    );
    expect(screen.getByTestId('bottom-nav-action-matches')).toHaveAttribute(
      'aria-disabled',
      'true'
    );

    expect(screen.getByTestId('bottom-nav-action-swipe')).not.toHaveAttribute(
      'disabled'
    );
    expect(screen.getByTestId('bottom-nav-action-swipe')).toHaveAttribute(
      'aria-disabled',
      'false'
    );
  });
});
