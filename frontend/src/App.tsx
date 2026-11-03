import { RouterProvider } from 'react-router-dom';

import { AuthProvider, QueryProvider } from '@app/providers';
import { router } from '@app/router';

export const App = () => (
  <QueryProvider>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </QueryProvider>
);
