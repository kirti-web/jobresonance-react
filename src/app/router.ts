import { createBrowserRouter } from 'react-router';
import { appStore } from '@/store/appStore';
import { createRoutes } from './routes/routes';

export const router = createBrowserRouter(createRoutes(() => appStore.getState().session));
