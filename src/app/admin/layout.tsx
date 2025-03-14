'use client'

import React from "react";
import { AuthWrapper } from "./authWrapper";
import './style.scss'

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {

  return (
    <AuthWrapper>
      {children}
    </AuthWrapper>
  );
}