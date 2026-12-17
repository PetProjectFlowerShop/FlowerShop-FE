// AppProviders is a single place to configure all application-level providers.
// This keeps main.tsx clean and makes it easy to add new global providers
// (e.g. auth, data fetching, feature flags) in one place.

import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from '../theme';
import DrawerProvider from '../providers/DrawerProvider';
import { LoadingProvider } from './loading/LoadingProvider';
import { NotificationProvider } from './notifications/NotificationProvider';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { queryClient } from '../lib/react-query';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ScrollToTop } from './ScrollToTop';

type Props = {
  children: React.ReactNode;
};

export function AppProviders({ children }: Props) {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ScrollToTop />
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <ThemeProvider theme={theme}>
            <CssBaseline />

            <DrawerProvider>
              <LoadingProvider>
                <NotificationProvider>{children}</NotificationProvider>
              </LoadingProvider>
            </DrawerProvider>
          </ThemeProvider>
        </LocalizationProvider>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
