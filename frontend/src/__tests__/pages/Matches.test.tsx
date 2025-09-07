import useFetch from '@/hooks/use-fetch';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Matches from '../../pages/Matches';
import { ResponseStatus } from '../../utils/api';

vi.mock('@/hooks/use-fetch', () => ({
  default: vi.fn(() => ({
    data: null,
    status: ResponseStatus.LOADING,
    fetch: vi.fn(),
  })),
}));

vi.mock('@/layout/Layout', () => ({
  default: vi.fn(({ children }) => <div data-testid="layout">{children}</div>),
}));

vi.mock('@/components/loader/Loader', () => ({
  Loader: vi.fn(({ isLoading }) =>
    isLoading ? <div data-testid="loader">Loading...</div> : null
  ),
}));

vi.mock('@mui/material/Avatar', () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  default: (props: any) => <img {...props} data-testid="match-avatar" />,
}));

vi.mock('@mui/material/List', () => ({
  default: vi.fn(({ children }) => (
    <ul data-testid="match-list">{children}</ul>
  )),
}));

vi.mock('@mui/material/ListItem', () => ({
  default: vi.fn(({ children }) => (
    <li data-testid="match-item">{children}</li>
  )),
}));

vi.mock('@mui/material/ListItemAvatar', () => ({
  default: vi.fn(({ children }) => (
    <div data-testid="match-avatar">{children}</div>
  )),
}));

vi.mock('@mui/material/ListItemText', () => ({
  default: vi.fn(({ primary, secondary }) => (
    <div data-testid="list-item-text">
      <div>{primary}</div>
      <div>{secondary}</div>
    </div>
  )),
}));

vi.mock('@mui/material/Divider', () => ({
  default: vi.fn(() => <hr data-testid="divider" />),
}));

vi.mock('@mui/material/Typography', () => ({
  default: vi.fn(({ children }) => (
    <span data-testid="typography">{children}</span>
  )),
}));

vi.mock('@/services/user.service', () => ({
  getMatchesApiParams: vi.fn(),
}));

describe('Matches page', () => {
  it('should render loader when data is loading', () => {
    vi.mocked(useFetch).mockReturnValue({
      data: null,
      status: ResponseStatus.LOADING,
      fetch: vi.fn(),
    });
    render(<Matches />);
    expect(screen.getByTestId('loader')).toBeInTheDocument();
  });

  it('should render empty state message when there are no matches', () => {
    vi.mocked(useFetch).mockReturnValue({
      data: [],
      status: ResponseStatus.SUCCESS,
      fetch: vi.fn(),
    });
    render(<Matches />);
    expect(screen.getByTestId('no-matches')).toBeInTheDocument();
  });

  it('should render error message when there is an error', () => {
    vi.mocked(useFetch).mockReturnValue({
      data: null,
      status: ResponseStatus.ERROR,
      fetch: vi.fn(),
    });
    render(<Matches />);
    expect(screen.getByTestId('error-message')).toBeInTheDocument();
  });
});
