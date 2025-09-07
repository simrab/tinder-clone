export type FetchDataProps<B> = {
  useExternalUrl?: boolean;
  url: string;
  method: ApiMethodType;
  body?: B;
  skipInitialFetch?: boolean;
};

export const ApiMethods = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
} as const;

export type ApiMethodType = (typeof ApiMethods)[keyof typeof ApiMethods];
