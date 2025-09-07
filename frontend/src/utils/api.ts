// import { getStoredAuthToken } from './authToken';

export const defaults = {
  baseURL: process.env.API_URL || 'http://localhost:3000',
  headers: () => ({
    'Content-Type': 'application/json',
    // This could be added if we used somekind of authentication or we could use a provider like Keycloak or AuthSquare
    // Authorization: getStoredAuthToken()
    //   ? `Bearer ${getStoredAuthToken()}`
    //   : undefined,
  }),
  error: {
    code: 'INTERNAL_ERROR',
    message:
      'Something went wrong. Please check your internet connection or contact our support.',
    status: 503,
    data: {},
  },
};

export const ResponseStatus = {
  SUCCESS: 'success',
  ERROR: 'error',
  LOADING: 'loading',
} as const;

export type ResponseStatusType =
  (typeof ResponseStatus)[keyof typeof ResponseStatus];
