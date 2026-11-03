import { createBrowserRouter } from 'react-router-dom';


import { LoginPage } from '@pages/login';
import { RegisterPage } from '@pages/register';
import { TodosPage } from '@pages/todos';

import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';

export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [{ path: '/', element: <TodosPage /> }],
  },
]);
