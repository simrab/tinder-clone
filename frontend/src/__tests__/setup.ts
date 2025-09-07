// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference types="@testing-library/jest-dom" />
import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock fetch globally
global.fetch = vi.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({}),
  } as Response)
);

// Mock navigator.vibrate
Object.defineProperty(window.navigator, 'vibrate', {
  value: vi.fn(),
  writable: true,
});

// Reset all mocks before each test
beforeEach(() => {
  vi.resetAllMocks();
});
