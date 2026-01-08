import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './KimlikSaglayici';
import { RoleName } from '../types';

export const RolKorumaliRota = ({
  roles,
  children,
}: {
  roles?: RoleName[];
  children: React.ReactNode;
}) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role.name)) return <Navigate to="/" replace />;
  return <>{children}</>;
};

