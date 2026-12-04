import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router/dom';
import { Toaster } from 'sonner';
import { useDocumentTheme } from '@/hooks/useDocumentTheme';
import { appStore } from '@/store/appStore';
import { router } from './router';

function AppShell() {
  const theme = useDocumentTheme();

  return (
    <>
      <RouterProvider router={router} />
      <Toaster theme={theme} position="bottom-right" richColors closeButton />
    </>
  );
}

export function AppProvider() {
  return (
    <Provider store={appStore}>
      <AppShell />
    </Provider>
  );
}
