import { type ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';

export type ProvidersProps = {
  children: ReactNode;
};

/**
 * Central place to compose app-wide context providers. Currently just routing;
 * add query/theme providers here as the app grows.
 */
export function Providers({ children }: Readonly<ProvidersProps>) {
  return <BrowserRouter>{children}</BrowserRouter>;
}
