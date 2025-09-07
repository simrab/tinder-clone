import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as zustandModule from 'zustand';
import useFetchData from '../../hooks/use-fetch';
import Home from '../../pages/Home';
import { ResponseStatus } from '../../utils/api';
vi.mock('zustand');
vi.mock('../../hooks/use-fetch');

vi.mock('../../components/card/PickerCardList', () => ({
  default: vi.fn(() => (
    <div data-testid="picker-card-list">PickerCardList</div>
  )),
}));

vi.mock('../../components/loader/Loader', () => ({
  Loader: vi.fn(({ isLoading }) =>
    isLoading ? <div data-testid="loader">Loading...</div> : null
  ),
}));

vi.mock('../../layout/Layout', () => ({
  default: vi.fn(({ children }) => <div data-testid="layout">{children}</div>),
}));

describe('Home page', () => {
  const mockUpdateUsers = vi.fn();
  const mockUsers = [
    { id: { value: '123' }, name: { first: 'Test', last: 'User' } },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(zustandModule.useStore).mockImplementation((_store, selector) => {
      if (selector && selector.toString().includes('updateCurrentUsers')) {
        return mockUpdateUsers;
      }
      return mockUsers;
    });
  });

  it('should render loader when data is loading', () => {
    vi.mocked(useFetchData)
      .mockReturnValueOnce({
        data: null,
        status: ResponseStatus.LOADING,
        fetch: vi.fn(),
      })
      .mockReturnValueOnce({
        data: undefined,
        status: ResponseStatus.LOADING,
        fetch: vi.fn(),
      });
    render(<Home />);
    expect(screen.getByTestId('loader')).toBeInTheDocument();
  });
});
