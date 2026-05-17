import React from 'react';

// Auth removed — all routes are public. AuthGuard is now a passthrough.
const AuthGuard = ({ children }: { children: React.ReactNode }) => <>{children}</>;

export default AuthGuard;
