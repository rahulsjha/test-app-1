// Dummy API credentials. Nothing here is real; USE_MOCKS keeps every call local.
export const apiConfig = {
  baseUrl: process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://api.troveo.example/v1',
  apiKey: process.env.EXPO_PUBLIC_API_KEY ?? 'pk_test_dummy_000000000000',
  useMocks: (process.env.EXPO_PUBLIC_USE_MOCKS ?? 'true') === 'true',
} as const;
