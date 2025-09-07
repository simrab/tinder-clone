// This could be used to store auth tokens in localStorage
export const getStoredAuthToken = () => localStorage.getItem('authToken');

export const storeAuthToken = (token: string) =>
  localStorage.setItem('authToken', token);

export const removeStoredAuthToken = () => localStorage.removeItem('authToken');
