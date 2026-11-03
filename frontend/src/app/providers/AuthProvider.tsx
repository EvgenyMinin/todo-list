import type { ReactNode } from 'react';

import { AuthContextProvider } from '@features/auth';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  return <AuthContextProvider>{children}</AuthContextProvider>;
};
