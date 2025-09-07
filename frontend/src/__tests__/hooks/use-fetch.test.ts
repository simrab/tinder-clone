import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useStore } from 'zustand/react';
import useFetchData from '../../hooks/use-fetch';
import { ResponseStatus } from '../../utils/api';

const mockSetError = vi.fn();
const mockSetNotification = vi.fn();

vi.mock('zustand/react', () => {
  return {
    useStore: vi.fn((_store, selector) => {
      if (typeof selector === 'function') {
        if (selector.toString().includes('setError')) {
          return mockSetError;
        }
        if (selector.toString().includes('setNotification')) {
          return mockSetNotification;
        }
      }
      return undefined;
    }),
  };
});

vi.mock('@/state/error.state', () => ({
  useErrorStore: {
    setError: vi.fn(),
  },
}));

vi.mock('@/state/notification.state', () => ({
  useNotificationStore: {},
}));

global.fetch = vi.fn();

describe('useFetchData', () => {
  const mockedUseStore = vi.mocked(useStore);

  beforeEach(() => {
    vi.clearAllMocks();

    mockedUseStore
      .mockReturnValueOnce(mockSetError)
      .mockReturnValueOnce(mockSetNotification);
  });

  it('should initialize with loading state', () => {
    const { result } = renderHook(() =>
      useFetchData({
        url: 'test-url',
        method: 'GET',
        skipInitialFetch: true,
      })
    );

    expect(result.current.status).toBe(ResponseStatus.LOADING);
    expect(result.current.data).toBeNull();
    expect(typeof result.current.fetch).toBe('function');
  });

  it('should fetch data successfully', async () => {
    const mockData = { results: [{ id: 1, name: 'Test' }] };
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockData,
    } as Response);

    const { result } = renderHook(() =>
      useFetchData({
        url: 'test-url',
        method: 'GET',
        skipInitialFetch: false,
      })
    );

    await waitFor(() => {
      expect(result.current.status).toBe(ResponseStatus.SUCCESS);
    });

    expect(result.current.data).toEqual(mockData.results);
    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/test-url',
      {
        headers: { 'Content-Type': 'application/json' },
        method: 'GET',
      }
    );
  });

  it('should handle fetch errors', async () => {
    const errorMessage = 'Network error';
    vi.mocked(global.fetch).mockRejectedValueOnce(new Error(errorMessage));

    const { result } = renderHook(() =>
      useFetchData({
        url: 'test-url',
        method: 'GET',
        skipInitialFetch: false,
      })
    );

    await waitFor(() => {
      expect(result.current.status).toBe(ResponseStatus.ERROR);
    });

    expect(mockSetError).toHaveBeenCalledWith(errorMessage);
    expect(mockSetNotification).toHaveBeenCalledWith(
      true,
      errorMessage,
      'error'
    );
    expect(result.current.data).toBeNull();
  });

  it('should use external URL when specified', async () => {
    const mockData = { results: [] };
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockData,
    } as Response);

    const externalUrl = 'https://external-api.com/test';
    const { result } = renderHook(() =>
      useFetchData({
        url: externalUrl,
        method: 'GET',
        useExternalUrl: true,
        skipInitialFetch: false,
      })
    );

    await waitFor(() => {
      expect(result.current.status).toBe(ResponseStatus.SUCCESS);
    });

    expect(global.fetch).toHaveBeenCalledWith(externalUrl, {
      headers: { 'Content-Type': 'application/json' },
      method: 'GET',
    });
  });

  it('should include body in POST request', async () => {
    const mockData = { results: [] };
    const requestBody = { name: 'Test', email: 'test@example.com' };

    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockData,
    } as Response);

    const { result } = renderHook(() =>
      useFetchData({
        url: 'test-url',
        method: 'POST',
        skipInitialFetch: true,
      })
    );

    await result.current.fetch(requestBody);

    await waitFor(() => {
      expect(result.current.status).toBe(ResponseStatus.SUCCESS);
    });

    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/test-url',
      {
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
        body: JSON.stringify(requestBody),
      }
    );
  });

  it('should allow manual fetch calls', async () => {
    const mockData = { results: [{ id: 2, name: 'Manual Test' }] };
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockData,
    } as Response);

    const { result } = renderHook(() =>
      useFetchData({
        url: 'test-url',
        method: 'GET',
        skipInitialFetch: true,
      })
    );

    // Initially should be in loading state with no data
    expect(result.current.status).toBe(ResponseStatus.LOADING);
    expect(result.current.data).toBeNull();

    // Call fetch manually
    await result.current.fetch();

    await waitFor(() => {
      expect(result.current.status).toBe(ResponseStatus.SUCCESS);
    });

    expect(result.current.data).toEqual(mockData.results);
  });

  it('should not fetch if URL is not provided', () => {
    const { result } = renderHook(() =>
      useFetchData({
        url: '',
        method: 'GET',
        skipInitialFetch: false,
      })
    );

    expect(result.current.status).toBe(ResponseStatus.LOADING);
    expect(result.current.data).toBeNull();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('should handle string errors correctly', async () => {
    const errorMessage = 'String error';
    vi.mocked(global.fetch).mockRejectedValueOnce(errorMessage);

    const { result } = renderHook(() =>
      useFetchData({
        url: 'test-url',
        method: 'GET',
        skipInitialFetch: false,
      })
    );

    await waitFor(() => {
      expect(result.current.status).toBe(ResponseStatus.ERROR);
    });

    expect(mockSetError).toHaveBeenCalledWith(errorMessage);
    expect(mockSetNotification).toHaveBeenCalledWith(
      true,
      errorMessage,
      'error'
    );
  });

  it('should handle unknown error types with default message', async () => {
    const unknownError = { something: 'unknown' };
    vi.mocked(global.fetch).mockRejectedValueOnce(unknownError);

    const { result } = renderHook(() =>
      useFetchData({
        url: 'test-url',
        method: 'GET',
        skipInitialFetch: false,
      })
    );

    await waitFor(() => {
      expect(result.current.status).toBe(ResponseStatus.ERROR);
    });

    expect(mockSetError).toHaveBeenCalledWith(
      'Something went wrong. Please check your internet connection or contact our support.'
    );
  });

  it('should pass body parameter to manual fetch calls', async () => {
    const mockData = { results: [] };
    const requestBody = { id: 123, name: 'Manual fetch body' };

    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockData,
    } as Response);

    const { result } = renderHook(() =>
      useFetchData({
        url: 'test-url',
        method: 'POST',
        skipInitialFetch: true,
      })
    );

    await result.current.fetch(requestBody);

    await waitFor(() => {
      expect(result.current.status).toBe(ResponseStatus.SUCCESS);
    });

    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/test-url',
      {
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
        body: JSON.stringify(requestBody),
      }
    );
  });

  it('should handle multiple test runs without interference', async () => {
    const mockData = { results: [{ id: 3, name: 'Isolated Test' }] };
    vi.mocked(global.fetch).mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockData,
    } as Response);

    const { result } = renderHook(() =>
      useFetchData({
        url: 'isolated-test',
        method: 'GET',
        skipInitialFetch: false,
      })
    );

    await waitFor(() => {
      expect(result.current.status).toBe(ResponseStatus.SUCCESS);
    });

    expect(result.current.data).toEqual(mockData.results);
    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/isolated-test',
      {
        headers: { 'Content-Type': 'application/json' },
        method: 'GET',
      }
    );
  });
});
