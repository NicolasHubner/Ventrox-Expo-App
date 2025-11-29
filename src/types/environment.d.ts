declare namespace NodeJS {
  interface ProcessEnv {
    EXPO_PUBLIC_ENV: 'test' | 'development' | 'production';
    EXPO_PUBLIC_API_URL: string;
  }
}

declare module '@env' {
  export const EXPO_PUBLIC_ENV: 'test' | 'development' | 'production';
  export const EXPO_PUBLIC_API_URL: string;
}
